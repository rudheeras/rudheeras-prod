import test from 'node:test';
import assert from 'node:assert/strict';
import { buildInquiryEmailPayload, escapeHtml, sanitizeHeaderLine } from './emailTemplate';
import type { BusinessInquiry } from '../types/domain';

const sampleInquiry: BusinessInquiry = {
  id: 'inq-123',
  referenceId: 'RDH-2026-12345',
  name: 'Riya <script>alert(1)</script>',
  companyName: 'Global Trade\r\nBcc: evil@example.com',
  email: 'riya@buyer.example',
  phone: '+91 98200 12345',
  country: 'United Arab Emirates',
  productOfInterest: 'Industrial & Engineering Line',
  message: 'Hello RUDHEERAS,\nPlease share sourcing details.',
  status: 'new',
  createdAt: '2026-12-18T12:00:00.000Z',
};

test('escapeHtml escapes dangerous HTML characters', () => {
  assert.equal(
    escapeHtml('<script>"test"&\'x\'</script>'),
    '&lt;script&gt;&quot;test&quot;&amp;&#39;x&#39;&lt;/script&gt;'
  );
});

test('sanitizeHeaderLine strips CRLF characters', () => {
  assert.equal(sanitizeHeaderLine('Hello\r\nInjected: 1'), 'Hello Injected: 1');
});

test('buildInquiryEmailPayload sends to recipient, sets reply_to, and escapes HTML', () => {
  const payload = buildInquiryEmailPayload(sampleInquiry, {
    toEmail: 'kushal@rudheeras.com',
    fromEmail: 'RUDHEERAS Website <onboarding@resend.dev>',
  });

  assert.deepEqual(payload.to, ['kushal@rudheeras.com']);
  assert.equal(payload.from, 'RUDHEERAS Website <onboarding@resend.dev>');
  assert.equal(payload.reply_to, 'riya@buyer.example');
  assert.equal(payload.subject.includes('\r'), false);
  assert.equal(payload.subject.includes('\n'), false);
  assert.equal(payload.html.includes('<script>'), false);
  assert.equal(payload.html.includes('&lt;script&gt;'), true);
  assert.equal(payload.html.includes('Hello RUDHEERAS,<br />Please share sourcing details.'), true);
  assert.equal(payload.text.includes('RDH-2026-12345'), true);
});
