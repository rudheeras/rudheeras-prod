import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { LogOut, Pencil, Plus, Trash2, X } from 'lucide-react';
import { validateProductInput } from '../lib/validation';
import type {
  AdminStatus,
  BusinessInquiry,
  InquiryStatus,
  ProductItem,
  ProductSpecification,
} from '../types/domain';

interface ManagePageProps {
  products: ProductItem[];
  onProductsChanged: () => Promise<void>;
  onNavigate: (path: string) => void;
}

const PRESET_IMAGES = [
  { label: 'Industrial & Engineering Photo', value: '/src/assets/images/category_industrial_1797651507341.jpg' },
  { label: 'Agricultural Commodities Photo', value: '/src/assets/images/category_agricultural_1797651509049.jpg' },
  { label: 'Textiles & Woven Goods Photo', value: '/src/assets/images/category_textiles_1797651508472.jpg' },
  { label: 'Cargo Ship Visual', value: '/src/assets/images/intro_cargo_ship_1797651506715.jpg' },
  { label: 'Logistics Warehouse Visual', value: '/src/assets/images/global_warehouse_1797651507169.jpg' },
  { label: 'Typographic Card (No Photo)', value: '' },
];

export function ManagePage({ products, onProductsChanged, onNavigate }: ManagePageProps) {
  // Keep admin token strictly in React memory (never persisted to localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<AdminStatus | null>(null);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [activeTab, setActiveTab] = useState<'products' | 'inquiries'>('products');
  const [inquiries, setInquiries] = useState<BusinessInquiry[]>([]);
  const [feedback, setFeedback] = useState('');
  const [actionError, setActionError] = useState('');

  // Product editor state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('');
  const [formShort, setFormShort] = useState('');
  const [formFull, setFormFull] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formPlaceholder, setFormPlaceholder] = useState(false);
  const [formSpecs, setFormSpecs] = useState<ProductSpecification[]>([]);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [savingProduct, setSavingProduct] = useState(false);

  const loadStatus = useCallback(async (currentToken: string | null) => {
    try {
      const headers: Record<string, string> = {};
      if (currentToken) headers.Authorization = `Bearer ${currentToken}`;
      const res = await fetch('/api/admin/status', { headers });
      if (!res.ok) return;
      const data = (await res.json()) as AdminStatus;
      setStatus(data);
    } catch {
      // ignore transient network errors
    }
  }, []);

  const loadInquiries = useCallback(async (currentToken: string) => {
    try {
      const res = await fetch('/api/inquiries', {
        headers: { Authorization: `Bearer ${currentToken}` },
      });
      if (res.ok) {
        const data = (await res.json()) as { inquiries: BusinessInquiry[] };
        setInquiries(data.inquiries || []);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    void loadStatus(token);
  }, [loadStatus, token]);

  useEffect(() => {
    if (token) {
      void loadInquiries(token);
    }
  }, [token, loadInquiries]);

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);

    const endpoint = status?.needsSetup ? '/api/admin/claim' : '/api/admin/login';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setPassword('');
      setToken(data.token);
      setStatus((prev) =>
        prev ? { ...prev, needsSetup: false, authenticated: true } : prev
      );
    } catch {
      setAuthError('Unable to reach server. Please try again.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    if (token) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch {
        // ignore
      }
    }
    setToken(null);
    setInquiries([]);
    setShowEditor(false);
  };

  const openCreateEditor = () => {
    setEditingId(null);
    setFormName('');
    setFormCategory('');
    setFormShort('');
    setFormFull('');
    setFormImage('');
    setFormPlaceholder(false);
    setFormSpecs([{ label: 'Origin', value: '' }]);
    setFormErrors({});
    setShowEditor(true);
    setFeedback('');
    setActionError('');
  };

  const openEditEditor = (item: ProductItem) => {
    setEditingId(item.id);
    setFormName(item.name);
    setFormCategory(item.category);
    setFormShort(item.shortDescription);
    setFormFull(item.fullDescription);
    setFormImage(item.imageUrl);
    setFormPlaceholder(item.isPlaceholder);
    setFormSpecs(item.specifications.length > 0 ? item.specifications : []);
    setFormErrors({});
    setShowEditor(true);
    setFeedback('');
    setActionError('');
  };

  const handleSaveProduct = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setActionError('');
    setFeedback('');

    const validation = validateProductInput({
      name: formName,
      category: formCategory,
      shortDescription: formShort,
      fullDescription: formFull,
      imageUrl: formImage,
      isPlaceholder: formPlaceholder,
      specifications: formSpecs,
    });

    if (!validation.valid || !validation.sanitized) {
      setFormErrors(validation.errors);
      return;
    }

    setFormErrors({});
    setSavingProduct(true);

    try {
      const url = editingId ? `/api/products/${editingId}` : '/api/products';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(validation.sanitized),
      });
      const data = (await res.json()) as { error?: string; errors?: Record<string, string> };
      if (!res.ok) {
        if (data.errors) setFormErrors(data.errors);
        setActionError(data.error || 'Could not save product.');
        return;
      }
      await onProductsChanged();
      setShowEditor(false);
      setFeedback(editingId ? 'Portfolio entry updated.' : 'New portfolio entry added.');
    } catch {
      setActionError('Network error while saving product.');
    } finally {
      setSavingProduct(false);
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!token) return;
    setActionError('');
    setFeedback('');
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        setActionError('Failed to delete product.');
        return;
      }
      await onProductsChanged();
      setFeedback(`Removed "${name}" from the portfolio.`);
    } catch {
      setActionError('Network error while deleting product.');
    }
  };

  const handleUpdateInquiryStatus = async (id: string, newStatus: InquiryStatus) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setInquiries((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
        );
      }
    } catch {
      // ignore
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setInquiries((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      // ignore
    }
  };

  return (
    <div className="bg-[#080808] text-white pt-20 min-h-screen">
      <section className="py-14 border-b border-white/10">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-[#E50914]">
              Admin Workspace
            </span>
            <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl tracking-tight">
              Portfolio &amp; Inquiries Manager
            </h1>
          </div>
          {token && (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white text-xs font-semibold uppercase tracking-[0.1em] px-4 py-2.5 transition-colors cursor-pointer self-start"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign Out
            </button>
          )}
        </div>
      </section>

      <section className="bg-[#F5F5F4] text-[#080808] py-14 sm:py-20 min-h-[70vh]">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          {!token ? (
            <div className="max-w-md mx-auto bg-white border border-neutral-300 p-8 sm:p-10">
              <h2 className="font-display font-bold text-2xl text-[#080808]">
                {status?.needsSetup ? 'Set up admin password' : 'Sign in to manage portfolio'}
              </h2>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                {status?.needsSetup
                  ? 'First-run setup: create an admin password (8+ characters) to unlock adding, editing, and removing products and reviewing buyer inquiries.'
                  : status?.envConfigured
                    ? 'Enter your configured ADMIN_PASSCODE to manage products and inquiries.'
                    : 'Enter your admin password to manage products and review submitted inquiries.'}
              </p>

              <form onSubmit={handleAuthSubmit} className="mt-6 space-y-5">
                {authError && (
                  <div className="border border-[#E50914] bg-red-50 px-4 py-3 text-xs text-[#99060e]" role="alert">
                    {authError}
                  </div>
                )}
                <div>
                  <label
                    htmlFor="admin-password"
                    className="block text-xs font-semibold uppercase tracking-[0.08em] text-neutral-700 mb-2"
                  >
                    {status?.needsSetup ? 'New Admin Password' : 'Admin Password'}
                  </label>
                  <input
                    id="admin-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={status?.needsSetup ? 'Minimum 8 characters' : 'Enter password'}
                    required
                    minLength={status?.needsSetup ? 8 : 1}
                    className="w-full border border-neutral-300 focus:border-[#080808] px-4 py-3 text-sm bg-white"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full bg-[#E50914] hover:bg-[#c80812] disabled:bg-neutral-400 text-white text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3.5 transition-colors cursor-pointer"
                >
                  {authBusy
                    ? 'Please wait...'
                    : status?.needsSetup
                      ? 'Save Admin Password'
                      : 'Sign In'}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-300 pb-4">
                <div className="flex items-center gap-2" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'products'}
                    onClick={() => setActiveTab('products')}
                    className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] border transition-colors cursor-pointer ${
                      activeTab === 'products'
                        ? 'bg-[#080808] text-white border-[#080808]'
                        : 'bg-white text-neutral-700 border-neutral-300 hover:border-[#080808]'
                    }`}
                  >
                    Products ({products.length})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'inquiries'}
                    onClick={() => setActiveTab('inquiries')}
                    className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] border transition-colors cursor-pointer ${
                      activeTab === 'inquiries'
                        ? 'bg-[#080808] text-white border-[#080808]'
                        : 'bg-white text-neutral-700 border-neutral-300 hover:border-[#080808]'
                    }`}
                  >
                    Inquiries ({inquiries.length})
                  </button>
                </div>

                {activeTab === 'products' && (
                  <button
                    type="button"
                    onClick={openCreateEditor}
                    className="inline-flex items-center gap-2 bg-[#E50914] hover:bg-[#c80812] text-white text-xs font-semibold uppercase tracking-[0.1em] px-5 py-2.5 transition-colors cursor-pointer"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Add Product
                  </button>
                )}
              </div>

              {feedback && (
                <div className="border border-neutral-300 bg-white px-5 py-3 text-sm text-[#080808]" role="status">
                  {feedback}
                </div>
              )}
              {actionError && (
                <div className="border border-[#E50914] bg-red-50 px-5 py-3 text-sm text-[#99060e]" role="alert">
                  {actionError}
                </div>
              )}

              {/* Product Editor Form */}
              {activeTab === 'products' && showEditor && (
                <div className="bg-white border border-neutral-300 p-6 sm:p-8">
                  <div className="flex items-center justify-between pb-5 mb-6 border-b border-neutral-200">
                    <h2 className="font-display font-bold text-xl">
                      {editingId ? 'Edit Portfolio Entry' : 'Add New Portfolio Entry'}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowEditor(false)}
                      aria-label="Close editor"
                      className="p-2 text-neutral-600 hover:text-[#080808] cursor-pointer"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <form onSubmit={handleSaveProduct} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="prod-name" className="block text-xs font-semibold uppercase tracking-[0.08em] text-neutral-700 mb-1.5">
                          Product / Line Name *
                        </label>
                        <input
                          id="prod-name"
                          type="text"
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm"
                        />
                        {formErrors.name && <p className="text-xs text-[#E50914] mt-1">{formErrors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="prod-cat" className="block text-xs font-semibold uppercase tracking-[0.08em] text-neutral-700 mb-1.5">
                          Category *
                        </label>
                        <input
                          id="prod-cat"
                          type="text"
                          value={formCategory}
                          onChange={(e) => setFormCategory(e.target.value)}
                          placeholder="e.g. Spices & Agro Products"
                          className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm"
                        />
                        {formErrors.category && <p className="text-xs text-[#E50914] mt-1">{formErrors.category}</p>}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="prod-short" className="block text-xs font-semibold uppercase tracking-[0.08em] text-neutral-700 mb-1.5">
                        Short Description *
                      </label>
                      <input
                        id="prod-short"
                        type="text"
                        value={formShort}
                        onChange={(e) => setFormShort(e.target.value)}
                        className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm"
                      />
                      {formErrors.shortDescription && (
                        <p className="text-xs text-[#E50914] mt-1">{formErrors.shortDescription}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="prod-full" className="block text-xs font-semibold uppercase tracking-[0.08em] text-neutral-700 mb-1.5">
                        Full Description *
                      </label>
                      <textarea
                        id="prod-full"
                        rows={4}
                        value={formFull}
                        onChange={(e) => setFormFull(e.target.value)}
                        className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm"
                      />
                      {formErrors.fullDescription && (
                        <p className="text-xs text-[#E50914] mt-1">{formErrors.fullDescription}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="prod-image" className="block text-xs font-semibold uppercase tracking-[0.08em] text-neutral-700 mb-1.5">
                          Image URL (Optional)
                        </label>
                        <input
                          id="prod-image"
                          type="text"
                          value={formImage}
                          onChange={(e) => setFormImage(e.target.value)}
                          placeholder="https://... or /src/assets/images/..."
                          className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm"
                        />
                        {formErrors.imageUrl && (
                          <p className="text-xs text-[#E50914] mt-1">{formErrors.imageUrl}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="prod-preset" className="block text-xs font-semibold uppercase tracking-[0.08em] text-neutral-700 mb-1.5">
                          Or Pick Built-In Visual
                        </label>
                        <select
                          id="prod-preset"
                          value=""
                          onChange={(e) => {
                            if (e.target.value !== '__none__') setFormImage(e.target.value);
                          }}
                          className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm bg-white"
                        >
                          <option value="__none__">Select a preset image...</option>
                          {PRESET_IMAGES.map((p) => (
                            <option key={p.label} value={p.value}>
                              {p.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <label className="inline-flex items-center gap-2.5 text-sm text-neutral-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formPlaceholder}
                        onChange={(e) => setFormPlaceholder(e.target.checked)}
                        className="h-4 w-4 accent-[#E50914]"
                      />
                      Mark as editable placeholder template
                    </label>

                    <div className="pt-4 border-t border-neutral-200">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold uppercase tracking-[0.08em] text-neutral-700">
                          Specifications
                        </span>
                        <button
                          type="button"
                          onClick={() => setFormSpecs((prev) => [...prev, { label: '', value: '' }])}
                          className="text-xs font-semibold text-[#E50914] hover:underline cursor-pointer"
                        >
                          + Add Row
                        </button>
                      </div>
                      <div className="space-y-2.5">
                        {formSpecs.map((spec, idx) => (
                          <div key={idx} className="flex items-center gap-2.5">
                            <input
                              type="text"
                              placeholder="Label"
                              value={spec.label}
                              onChange={(e) =>
                                setFormSpecs((prev) =>
                                  prev.map((s, i) => (i === idx ? { ...s, label: e.target.value } : s))
                                )
                              }
                              className="w-1/3 border border-neutral-300 px-3 py-2 text-sm"
                            />
                            <input
                              type="text"
                              placeholder="Value"
                              value={spec.value}
                              onChange={(e) =>
                                setFormSpecs((prev) =>
                                  prev.map((s, i) => (i === idx ? { ...s, value: e.target.value } : s))
                                )
                              }
                              className="flex-1 border border-neutral-300 px-3 py-2 text-sm"
                            />
                            <button
                              type="button"
                              onClick={() => setFormSpecs((prev) => prev.filter((_, i) => i !== idx))}
                              aria-label="Remove specification row"
                              className="p-2 text-neutral-500 hover:text-[#E50914] cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 flex items-center gap-3">
                      <button
                        type="submit"
                        disabled={savingProduct}
                        className="bg-[#080808] hover:bg-[#E50914] text-white text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3 transition-colors cursor-pointer"
                      >
                        {savingProduct ? 'Saving...' : editingId ? 'Save Changes' : 'Create Entry'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowEditor(false)}
                        className="border border-neutral-300 hover:border-[#080808] text-xs font-semibold uppercase tracking-[0.1em] px-5 py-3 transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Products List */}
              {activeTab === 'products' && (
                <div className="bg-white border border-neutral-200 divide-y divide-neutral-200">
                  {products.map((item) => (
                    <div
                      key={item.id}
                      className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-xs text-neutral-500">
                          {item.category}
                          {item.isPlaceholder ? ' · Placeholder' : ''}
                        </p>
                        <button
                          type="button"
                          onClick={() => onNavigate(`/products/${item.slug}`)}
                          className="mt-1 font-display font-semibold text-lg text-[#080808] hover:text-[#E50914] transition-colors text-left cursor-pointer"
                        >
                          {item.name}
                        </button>
                        <p className="mt-1 text-sm text-neutral-600 line-clamp-1">
                          {item.shortDescription}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEditEditor(item)}
                          className="inline-flex items-center gap-1.5 border border-neutral-300 hover:border-[#080808] px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
                          aria-label={`Edit ${item.name}`}
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(item.id, item.name)}
                          className="inline-flex items-center gap-1.5 border border-neutral-300 hover:border-[#E50914] hover:text-[#E50914] px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
                          aria-label={`Delete ${item.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                  {products.length === 0 && (
                    <div className="p-10 text-center text-sm text-neutral-600">
                      No portfolio entries yet. Click &quot;Add Product&quot; to create your first entry.
                    </div>
                  )}
                </div>
              )}

              {/* Inquiries List */}
              {activeTab === 'inquiries' && (
                <div className="space-y-4">
                  {inquiries.length === 0 ? (
                    <div className="bg-white border border-neutral-200 p-10 text-center text-sm text-neutral-600">
                      No business inquiries submitted yet.
                    </div>
                  ) : (
                    inquiries.map((inq) => (
                      <article key={inq.id} className="bg-white border border-neutral-200 p-6">
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-neutral-100">
                          <div>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500">
                              <span className="font-mono text-[#080808] tabular-nums">
                                {inq.referenceId}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{new Date(inq.createdAt).toLocaleString()}</span>
                              <span aria-hidden="true">·</span>
                              <span>{inq.country}</span>
                            </div>
                            <h3 className="mt-2 font-display font-semibold text-lg text-[#080808]">
                              {inq.name} — {inq.companyName}
                            </h3>
                            <p className="mt-1 text-sm text-neutral-600">
                              {inq.email}
                              {inq.phone ? ` · ${inq.phone}` : ''}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <label htmlFor={`status-${inq.id}`} className="sr-only">
                              Inquiry status for {inq.name}
                            </label>
                            <select
                              id={`status-${inq.id}`}
                              value={inq.status}
                              onChange={(e) =>
                                handleUpdateInquiryStatus(inq.id, e.target.value as InquiryStatus)
                              }
                              className="border border-neutral-300 px-3 py-1.5 text-xs font-semibold bg-white"
                            >
                              <option value="new">New</option>
                              <option value="reviewed">Reviewed</option>
                              <option value="responded">Responded</option>
                            </select>
                            <button
                              type="button"
                              onClick={() => handleDeleteInquiry(inq.id)}
                              aria-label={`Delete inquiry from ${inq.name}`}
                              className="p-2 border border-neutral-300 hover:border-[#E50914] hover:text-[#E50914] transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <p className="mt-4 text-xs font-semibold text-neutral-500">
                          Interest: <span className="text-[#080808]">{inq.productOfInterest}</span>
                        </p>
                        <p className="mt-2 text-sm text-neutral-700 leading-relaxed whitespace-pre-line">
                          {inq.message}
                        </p>
                      </article>
                    ))
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
