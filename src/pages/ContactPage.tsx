import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  formatWhatsAppUrl,
  isSafeExternalHref,
  validateInquiryInput,
} from '../lib/validation';
import type { ProductItem } from '../types/domain';

interface ContactPageProps {
  products: ProductItem[];
  preselectedProduct?: string;
}

export function ContactPage({ products, preselectedProduct = '' }: ContactPageProps) {
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [productOfInterest, setProductOfInterest] = useState(
    preselectedProduct || 'General Export Inquiry'
  );
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<{ referenceId: string; message: string } | null>(null);

  useEffect(() => {
    if (preselectedProduct) {
      setProductOfInterest(preselectedProduct);
    }
  }, [preselectedProduct]);

  const whatsAppUrl = formatWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    `Hello ${siteConfig.brand.name}, I would like to discuss an international trade inquiry.`
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError('');

    const validation = validateInquiryInput({
      name,
      companyName,
      email,
      phone,
      country,
      productOfInterest,
      message,
      website,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.sanitized),
      });

      const data = (await response.json()) as {
        referenceId?: string;
        message?: string;
        error?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.error || 'Unable to submit inquiry right now. Please try again.');
        return;
      }

      setReceipt({
        referenceId: data.referenceId || 'RDH-RECEIVED',
        message: data.message || 'Thank you. Your inquiry has been received.',
      });
      setName('');
      setCompanyName('');
      setEmail('');
      setPhone('');
      setCountry('');
      setMessage('');
      setWebsite('');
    } catch {
      setServerError('Network error while submitting your inquiry. Please try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#080808] text-white pt-20">
      {/* Header */}
      <section className="py-20 sm:py-24 border-b border-white/10">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs tracking-[0.22em] text-[#E50914]">
              Contact Us
            </span>
            <h1 className="mt-4 font-display font-bold text-white text-[clamp(2.25rem,4.5vw,3.85rem)] leading-[1.06] tracking-[-0.025em]">
              Let&apos;s start a business inquiry.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#A3A3A3] leading-relaxed">
              Share your sourcing requirements, target destination market, or partnership questions.
              Every inquiry is stored securely for direct follow-up.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-white text-[#080808] py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Form */}
            <div className="lg:col-span-7">
              {receipt ? (
                <div
                  className="border border-neutral-300 bg-[#F5F5F4] p-8 sm:p-12"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle2 className="h-10 w-10 text-[#E50914]" aria-hidden="true" />
                  <h2 className="mt-5 font-display font-bold text-2xl sm:text-3xl text-[#080808]">
                    Inquiry received.
                  </h2>
                  <p className="mt-3 text-base text-neutral-700 leading-relaxed">
                    {receipt.message}
                  </p>
                  <div className="mt-6 pt-6 border-t border-neutral-300 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                    <span className="text-neutral-500">Reference ID</span>
                    <span className="font-mono font-semibold text-[#080808] tabular-nums">
                      {receipt.referenceId}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="mt-8 inline-flex items-center justify-center bg-[#080808] hover:bg-[#E50914] text-white text-xs font-semibold uppercase tracking-[0.12em] px-6 py-3.5 transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Honeypot field hidden from human visitors */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  {serverError && (
                    <div
                      className="border border-[#E50914] bg-red-50 px-5 py-4 text-sm text-[#99060e]"
                      role="alert"
                    >
                      {serverError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-neutral-700 mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'err-name' : undefined}
                        className={`w-full border px-4 py-3 text-sm text-[#080808] bg-white transition-colors ${
                          errors.name
                            ? 'border-[#E50914]'
                            : 'border-neutral-300 focus:border-[#080808]'
                        }`}
                      />
                      {errors.name && (
                        <p id="err-name" className="mt-1.5 text-xs text-[#E50914]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-company"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-neutral-700 mb-2"
                      >
                        Company Name *
                      </label>
                      <input
                        id="inquiry-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Organization or business name"
                        aria-invalid={Boolean(errors.companyName)}
                        aria-describedby={errors.companyName ? 'err-company' : undefined}
                        className={`w-full border px-4 py-3 text-sm text-[#080808] bg-white transition-colors ${
                          errors.companyName
                            ? 'border-[#E50914]'
                            : 'border-neutral-300 focus:border-[#080808]'
                        }`}
                      />
                      {errors.companyName && (
                        <p id="err-company" className="mt-1.5 text-xs text-[#E50914]">
                          {errors.companyName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-neutral-700 mb-2"
                      >
                        Business Email *
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        className={`w-full border px-4 py-3 text-sm text-[#080808] bg-white transition-colors ${
                          errors.email
                            ? 'border-[#E50914]'
                            : 'border-neutral-300 focus:border-[#080808]'
                        }`}
                      />
                      {errors.email && (
                        <p id="err-email" className="mt-1.5 text-xs text-[#E50914]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-neutral-700 mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+Country code and number"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'err-phone' : undefined}
                        className={`w-full border px-4 py-3 text-sm text-[#080808] bg-white transition-colors tabular-nums ${
                          errors.phone
                            ? 'border-[#E50914]'
                            : 'border-neutral-300 focus:border-[#080808]'
                        }`}
                      />
                      {errors.phone && (
                        <p id="err-phone" className="mt-1.5 text-xs text-[#E50914]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="inquiry-country"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-neutral-700 mb-2"
                      >
                        Country *
                      </label>
                      <input
                        id="inquiry-country"
                        type="text"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="Your country or market"
                        aria-invalid={Boolean(errors.country)}
                        aria-describedby={errors.country ? 'err-country' : undefined}
                        className={`w-full border px-4 py-3 text-sm text-[#080808] bg-white transition-colors ${
                          errors.country
                            ? 'border-[#E50914]'
                            : 'border-neutral-300 focus:border-[#080808]'
                        }`}
                      />
                      {errors.country && (
                        <p id="err-country" className="mt-1.5 text-xs text-[#E50914]">
                          {errors.country}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-product"
                        className="block text-xs font-semibold uppercase tracking-[0.08em] text-neutral-700 mb-2"
                      >
                        Product of Interest *
                      </label>
                      <select
                        id="inquiry-product"
                        value={productOfInterest}
                        onChange={(e) => setProductOfInterest(e.target.value)}
                        aria-invalid={Boolean(errors.productOfInterest)}
                        className={`w-full border px-4 py-3 text-sm text-[#080808] bg-white transition-colors ${
                          errors.productOfInterest
                            ? 'border-[#E50914]'
                            : 'border-neutral-300 focus:border-[#080808]'
                        }`}
                      >
                        <option value="General Export Inquiry">General Export Inquiry</option>
                        <option value="Custom Sourcing Request">Custom Sourcing Request</option>
                        <option value="Partnership Opportunity">Partnership Opportunity</option>
                        {products.map((item) => (
                          <option key={item.id} value={item.name}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                      {errors.productOfInterest && (
                        <p className="mt-1.5 text-xs text-[#E50914]">
                          {errors.productOfInterest}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold uppercase tracking-[0.08em] text-neutral-700 mb-2"
                    >
                      Inquiry Message *
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the products, specifications, estimated volume, or trade question you would like to discuss."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'err-message' : undefined}
                      className={`w-full border px-4 py-3 text-sm text-[#080808] bg-white transition-colors resize-y ${
                        errors.message
                          ? 'border-[#E50914]'
                          : 'border-neutral-300 focus:border-[#080808]'
                      }`}
                    />
                    {errors.message && (
                      <p id="err-message" className="mt-1.5 text-xs text-[#E50914]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center bg-[#E50914] hover:bg-[#c80812] disabled:bg-neutral-400 text-white text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] px-8 py-4 transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Submitting Inquiry...' : 'Submit Inquiry'}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Contact details & integration slots */}
            <aside className="lg:col-span-5 space-y-8">
              <div className="bg-[#0B0B0B] text-white p-8 sm:p-10 space-y-7">
                <div>
                  <h2 className="font-display font-semibold text-xl text-white">
                    Direct contact details
                  </h2>
                  <p className="mt-2 text-xs text-[#A3A3A3]">
                    Reach out directly by email, phone, or WhatsApp for international trade inquiries.
                  </p>
                </div>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Mail className="h-4 w-4 text-[#E50914] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-neutral-400">Business Email</p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-white hover:text-[#E50914] transition-colors break-all"
                      >
                        {siteConfig.contact.email}
                      </a>
                      {siteConfig.contact.contactDesignation && (
                        <p className="text-xs text-neutral-400 mt-0.5">
                          {siteConfig.contact.contactDesignation}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="h-4 w-4 text-[#E50914] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-neutral-400">Phone</p>
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, '')}`}
                        className="text-white hover:text-[#E50914] transition-colors tabular-nums"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="h-4 w-4 text-[#E50914] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-neutral-400">Business Address</p>
                      <p className="text-white leading-relaxed">
                        {siteConfig.contact.addressLine1}
                        <br />
                        {siteConfig.contact.addressLine2}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10">
                  {whatsAppUrl ? (
                    <a
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 w-full border border-white/25 hover:border-white text-white text-xs font-semibold uppercase tracking-[0.12em] px-5 py-3.5 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Message on WhatsApp
                    </a>
                  ) : (
                    <div className="flex items-start gap-3 text-xs text-neutral-400">
                      <MessageCircle className="h-4 w-4 text-neutral-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        WhatsApp direct chat activates automatically once the official business
                        number is configured.
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Google Maps integration slot */}
              {siteConfig.contact.mapsEmbedUrl && isSafeExternalHref(siteConfig.contact.mapsEmbedUrl) ? (
                <div className="border border-neutral-300 bg-neutral-100 aspect-[4/3] overflow-hidden">
                  <iframe
                    src={siteConfig.contact.mapsEmbedUrl}
                    title="RUDHEERAS Office Location Map"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              ) : (
                <div className="border border-neutral-300 bg-[#F5F5F4] p-7">
                  <p className="font-mono text-xs tracking-[0.14em] text-neutral-500">
                    Location
                  </p>
                  <p className="mt-2 text-sm text-[#080808] font-medium leading-relaxed">
                    {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${siteConfig.contact.addressLine1}, ${siteConfig.contact.addressLine2}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.1em] text-[#E50914] hover:underline"
                  >
                    Open in Google Maps
                  </a>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
