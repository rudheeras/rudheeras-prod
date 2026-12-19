import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULT_PRODUCTS } from './src/data/defaultCatalog';
import { buildInquiryEmailPayload } from './src/lib/emailTemplate';
import {
  cleanText,
  generateReferenceId,
  slugify,
  validateInquiryInput,
  validateProductInput,
} from './src/lib/validation';
import type { BusinessInquiry, InquiryStatus, ProductItem } from './src/types/domain';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const STORE_PATH = path.resolve(DATA_DIR, 'store.json');
const ADMIN_PATH = path.resolve(DATA_DIR, 'admin.json');

const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

interface StoreData {
  products: ProductItem[];
  inquiries: BusinessInquiry[];
}

interface AdminRecord {
  salt: string;
  hash: string;
  createdAt: string;
}

function ensureSafeDataPath(target: string): string {
  const resolved = path.resolve(target);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  return resolved;
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function atomicWriteJson(targetPath: string, payload: unknown): void {
  ensureDataDir();
  const safePath = ensureSafeDataPath(targetPath);
  const tmpPath = ensureSafeDataPath(`${targetPath}.${crypto.randomBytes(6).toString('hex')}.tmp`);
  fs.writeFileSync(tmpPath, JSON.stringify(payload, null, 2), 'utf8');
  fs.renameSync(tmpPath, safePath);
}

function readStore(): StoreData {
  try {
    const safePath = ensureSafeDataPath(STORE_PATH);
    if (!fs.existsSync(safePath)) {
      const initial: StoreData = { products: DEFAULT_PRODUCTS, inquiries: [] };
      atomicWriteJson(STORE_PATH, initial);
      return initial;
    }
    const raw = fs.readFileSync(safePath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      products: Array.isArray(parsed.products) ? parsed.products : DEFAULT_PRODUCTS,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    };
  } catch {
    return { products: DEFAULT_PRODUCTS, inquiries: [] };
  }
}

function writeStore(data: StoreData): void {
  atomicWriteJson(STORE_PATH, data);
}

function readAdminRecord(): AdminRecord | null {
  try {
    const safePath = ensureSafeDataPath(ADMIN_PATH);
    if (!fs.existsSync(safePath)) return null;
    const raw = fs.readFileSync(safePath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<AdminRecord>;
    if (typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return {
        salt: parsed.salt,
        hash: parsed.hash,
        createdAt: typeof parsed.createdAt === 'string' ? parsed.createdAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

function hashPassword(password: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  const candidate = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHash, 'hex');
  if (candidate.length !== expected.length) return false;
  return crypto.timingSafeEqual(candidate, expected);
}

function verifyEnvPasscode(candidate: string, configured: string): boolean {
  const a = crypto.createHash('sha256').update(candidate).digest();
  const b = crypto.createHash('sha256').update(configured).digest();
  return crypto.timingSafeEqual(a, b);
}

function createSessionToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + SESSION_TTL_MS,
      nonce: crypto.randomBytes(12).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

const revokedTokens = new Set<string>();

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || typeof header !== 'string') return null;
  if (!header.startsWith('Bearer ')) return null;
  const token = header.slice(7).trim();
  return token.length > 0 ? token : null;
}

function isAuthenticated(req: Request): boolean {
  const token = extractBearerToken(req);
  if (!token || revokedTokens.has(token)) return false;
  return verifySessionToken(token);
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  if (!isAuthenticated(req)) {
    res.status(401).json({ error: 'Authentication required to manage portfolio records.' });
    return;
  }
  next();
}

function getEnvPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

const DEFAULT_NOTIFICATION_EMAIL = 'kushal@rudheeras.com';
const DEFAULT_RESEND_FROM_EMAIL = 'RUDHEERAS Website <onboarding@resend.dev>';

function getNotificationRecipient(): string {
  return (process.env.CONTACT_NOTIFICATION_EMAIL || DEFAULT_NOTIFICATION_EMAIL).trim();
}

async function sendInquiryEmailViaResend(inquiry: BusinessInquiry): Promise<boolean> {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey) {
    return false;
  }

  const toEmail = getNotificationRecipient();
  const fromEmail = (process.env.RESEND_FROM_EMAIL || DEFAULT_RESEND_FROM_EMAIL).trim();
  const payload = buildInquiryEmailPayload(inquiry, { toEmail, fromEmail });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) {
      console.warn(`Resend notification returned HTTP ${response.status} for inquiry ${inquiry.referenceId}`);
      return false;
    }
    return true;
  } catch {
    console.warn(`Resend notification request failed for inquiry ${inquiry.referenceId}`);
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function resolveBaseUrl(req: Request): string {
  const envUrl = (process.env.APP_URL || '').trim().replace(/\/$/, '');
  if (envUrl && /^https?:\/\//i.test(envUrl)) {
    return envUrl;
  }
  const host = req.get('x-forwarded-host') || req.get('host') || `localhost:${PORT}`;
  const proto = req.get('x-forwarded-proto') || 'http';
  return `${proto}://${host}`;
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '128kb' }));

  // Lightweight security headers compatible with embedded preview iframe
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // --- Health ---
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // --- SEO dynamic files ---
  app.get('/robots.txt', (req, res) => {
    const base = resolveBaseUrl(req);
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /manage\nDisallow: /api/\nSitemap: ${base}/sitemap.xml\n`
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const base = resolveBaseUrl(req);
    const store = readStore();
    const staticPaths = ['/', '/about', '/products', '/process', '/why-rudheeras', '/contact'];
    const urls = [
      ...staticPaths.map((p) => `${base}${p}`),
      ...store.products.map((item) => `${base}/products/${encodeURIComponent(item.slug)}`),
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((u) => `  <url><loc>${xmlEscape(u)}</loc></url>`)
      .join('\n')}\n</urlset>\n`;
    res.type('application/xml').send(xml);
  });

  // --- Public Catalog API ---
  app.get('/api/products', (req, res) => {
    const store = readStore();
    const category = typeof req.query.category === 'string' ? req.query.category.trim().toLowerCase() : '';
    const items =
      !category || category === 'all'
        ? store.products
        : store.products.filter((item) => item.category.trim().toLowerCase() === category);
    res.json({ products: items });
  });

  app.get('/api/products/:slug', (req, res) => {
    const store = readStore();
    const targetSlug = cleanText(req.params.slug, 160);
    const item = store.products.find((p) => p.slug === targetSlug || p.id === targetSlug);
    if (!item) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    res.json({ product: item });
  });

  // --- Public Inquiry Submission API ---
  app.post('/api/inquiries', async (req, res) => {
    const result = validateInquiryInput(req.body || {});
    if (!result.valid || !result.sanitized) {
      res.status(400).json({ error: 'Please review the highlighted fields.', errors: result.errors });
      return;
    }

    // Silent honeypot drop for automated spam bots
    if (result.sanitized.website) {
      res.status(201).json({
        referenceId: generateReferenceId(),
        message: 'Thank you. Your inquiry has been received.',
      });
      return;
    }

    const store = readStore();
    const inquiry: BusinessInquiry = {
      id: `inq-${crypto.randomUUID()}`,
      referenceId: generateReferenceId(),
      name: result.sanitized.name,
      companyName: result.sanitized.companyName,
      email: result.sanitized.email,
      phone: result.sanitized.phone,
      country: result.sanitized.country,
      productOfInterest: result.sanitized.productOfInterest,
      message: result.sanitized.message,
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    store.inquiries.unshift(inquiry);
    writeStore(store);

    const emailNotificationSent = await sendInquiryEmailViaResend(inquiry);

    res.status(201).json({
      referenceId: inquiry.referenceId,
      notificationEmailConfigured: Boolean((process.env.RESEND_API_KEY || '').trim()),
      emailNotificationSent,
      message: 'Thank you. Your business inquiry has been securely recorded.',
    });
  });

  // --- Admin Auth API (first-run claim or env passcode) ---
  app.get('/api/admin/status', (req, res) => {
    const envPasscode = getEnvPasscode();
    const record = readAdminRecord();
    res.json({
      needsSetup: !envPasscode && !record,
      envConfigured: Boolean(envPasscode),
      authenticated: isAuthenticated(req),
      notificationEmailConfigured: Boolean((process.env.RESEND_API_KEY || '').trim()),
    });
  });

  app.post('/api/admin/claim', (req, res) => {
    if (getEnvPasscode()) {
      res.status(409).json({ error: 'Admin passcode is already configured via environment settings.' });
      return;
    }
    if (readAdminRecord()) {
      res.status(409).json({ error: 'Admin password has already been claimed. Please sign in.' });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Choose a password between 8 and 128 characters.' });
      return;
    }

    const { salt, hash } = hashPassword(password);
    const record: AdminRecord = {
      salt,
      hash,
      createdAt: new Date().toISOString(),
    };
    atomicWriteJson(ADMIN_PATH, record);

    const token = createSessionToken();
    res.status(201).json({ token });
  });

  app.post('/api/admin/login', (req, res) => {
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password) {
      res.status(400).json({ error: 'Please enter your admin password.' });
      return;
    }

    const envPasscode = getEnvPasscode();
    if (envPasscode) {
      if (!verifyEnvPasscode(password, envPasscode)) {
        res.status(401).json({ error: 'Invalid admin passcode.' });
        return;
      }
      res.json({ token: createSessionToken() });
      return;
    }

    const record = readAdminRecord();
    if (!record) {
      res.status(409).json({ error: 'Please complete first-run admin setup first.' });
      return;
    }
    if (!verifyPassword(password, record.salt, record.hash)) {
      res.status(401).json({ error: 'Invalid admin password.' });
      return;
    }
    res.json({ token: createSessionToken() });
  });

  app.post('/api/admin/logout', (req, res) => {
    const token = extractBearerToken(req);
    if (token) {
      revokedTokens.add(token);
    }
    res.json({ ok: true });
  });

  // --- Protected Portfolio CRUD API ---
  app.post('/api/products', requireAdmin, (req, res) => {
    const result = validateProductInput(req.body || {});
    if (!result.valid || !result.sanitized) {
      res.status(400).json({ error: 'Please check product fields.', errors: result.errors });
      return;
    }

    const store = readStore();
    const baseSlug = slugify(result.sanitized.name);
    let uniqueSlug = baseSlug;
    let counter = 2;
    while (store.products.some((p) => p.slug === uniqueSlug)) {
      uniqueSlug = `${baseSlug}-${counter++}`;
    }

    const newProduct: ProductItem = {
      id: `prd-${crypto.randomUUID().slice(0, 8)}`,
      slug: uniqueSlug,
      ...result.sanitized,
      updatedAt: new Date().toISOString(),
    };

    store.products.push(newProduct);
    writeStore(store);
    res.status(201).json({ product: newProduct });
  });

  app.put('/api/products/:id', requireAdmin, (req, res) => {
    const result = validateProductInput(req.body || {});
    if (!result.valid || !result.sanitized) {
      res.status(400).json({ error: 'Please check product fields.', errors: result.errors });
      return;
    }

    const store = readStore();
    const index = store.products.findIndex((p) => p.id === req.params.id);
    if (index === -1) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }

    const existing = store.products[index];
    const baseSlug = slugify(result.sanitized.name);
    let uniqueSlug = existing.name === result.sanitized.name ? existing.slug : baseSlug;
    let counter = 2;
    while (store.products.some((p, i) => i !== index && p.slug === uniqueSlug)) {
      uniqueSlug = `${baseSlug}-${counter++}`;
    }

    const updated: ProductItem = {
      ...existing,
      ...result.sanitized,
      slug: uniqueSlug,
      updatedAt: new Date().toISOString(),
    };

    store.products[index] = updated;
    writeStore(store);
    res.json({ product: updated });
  });

  app.delete('/api/products/:id', requireAdmin, (req, res) => {
    const store = readStore();
    const index = store.products.findIndex((p) => p.id === req.params.id);
    if (index === -1) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    store.products.splice(index, 1);
    writeStore(store);
    res.json({ ok: true });
  });

  // --- Protected Inquiry Management API ---
  app.get('/api/inquiries', requireAdmin, (_req, res) => {
    const store = readStore();
    res.json({ inquiries: store.inquiries });
  });

  app.patch('/api/inquiries/:id', requireAdmin, (req, res) => {
    const status = typeof req.body?.status === 'string' ? req.body.status : '';
    const allowed: InquiryStatus[] = ['new', 'reviewed', 'responded'];
    if (!allowed.includes(status as InquiryStatus)) {
      res.status(400).json({ error: 'Invalid inquiry status.' });
      return;
    }
    const store = readStore();
    const item = store.inquiries.find((i) => i.id === req.params.id);
    if (!item) {
      res.status(404).json({ error: 'Inquiry not found.' });
      return;
    }
    item.status = status as InquiryStatus;
    writeStore(store);
    res.json({ inquiry: item });
  });

  app.delete('/api/inquiries/:id', requireAdmin, (req, res) => {
    const store = readStore();
    const index = store.inquiries.findIndex((i) => i.id === req.params.id);
    if (index === -1) {
      res.status(404).json({ error: 'Inquiry not found.' });
      return;
    }
    store.inquiries.splice(index, 1);
    writeStore(store);
    res.json({ ok: true });
  });

  // Vite middleware in dev, static assets in production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RUDHEERAS server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
