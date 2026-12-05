import { useMemo, useState } from 'react';
import { Check, Copy, Lock, MessageCircle } from 'lucide-react';
import type {
  AgencySettings,
  BookingConfirmation,
  CarItem,
  Language,
} from '../types/rental';
import type { TranslationDictionary } from '../i18n/translations';
import { buildWhatsAppUrl, formatWhatsAppMessage } from '../utils/whatsapp';

interface BookingSectionProps {
  cars: CarItem[];
  settings: AgencySettings;
  language: Language;
  t: TranslationDictionary;
  selectedCarId: string;
  onSelectedCarChange: (carId: string) => void;
  branchId: string;
  onBranchChange: (branchId: string) => void;
  pickupDate: string;
  onPickupDateChange: (val: string) => void;
  returnDate: string;
  onReturnDateChange: (val: string) => void;
}

export function BookingSection({
  cars,
  settings,
  language,
  t,
  selectedCarId,
  onSelectedCarChange,
  branchId,
  onBranchChange,
  pickupDate,
  onPickupDateChange,
  returnDate,
  onReturnDateChange,
}: BookingSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const selectedCar = useMemo(
    () => cars.find((c) => c.id === selectedCarId) || cars[0],
    [cars, selectedCarId]
  );

  const rentalDays = useMemo(() => {
    if (!pickupDate || !returnDate) return 1;
    const start = new Date(`${pickupDate}T00:00:00Z`).getTime();
    const end = new Date(`${returnDate}T00:00:00Z`).getTime();
    if (Number.isNaN(start) || Number.isNaN(end) || end < start) return 0;
    return Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
  }, [pickupDate, returnDate]);

  const estimatedTotal = selectedCar ? rentalDays * selectedCar.pricePerDay : 0;

  const whatsappMessage = useMemo(() => {
    if (!confirmation) return '';
    return formatWhatsAppMessage(confirmation, language, notes);
  }, [confirmation, language, notes]);

  const whatsappHref = useMemo(() => {
    if (!whatsappMessage) return '#';
    return buildWhatsAppUrl(settings.whatsappPrimary, whatsappMessage);
  }, [settings.whatsappPrimary, whatsappMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (customerName.trim().length < 2) {
      setErrorMsg(t.booking.validation.nameRequired);
      return;
    }
    if (!/^[+\d\s()-]{6,30}$/.test(customerPhone.trim())) {
      setErrorMsg(t.booking.validation.phoneRequired);
      return;
    }
    if (!selectedCar) {
      setErrorMsg(t.booking.validation.carRequired);
      return;
    }
    if (rentalDays <= 0) {
      setErrorMsg(t.booking.validation.datesInvalid);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          branchId,
          carId: selectedCar.id,
          pickupDate,
          returnDate,
          notes: notes.trim(),
          language,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.confirmation) {
        setErrorMsg(data.error || t.booking.validation.datesInvalid);
        return;
      }
      setConfirmation(data.confirmation as BookingConfirmation);
      setCopied(false);
    } catch {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyMessage = async () => {
    if (!whatsappMessage) return;
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback silently ignored
    }
  };

  return (
    <section
      id="booking"
      className="py-16 lg:py-20 bg-[#0B121B] text-white border-t border-slate-800"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3">
            {t.booking.sectionTitle}
          </h2>
          <p className="text-slate-300 text-base leading-relaxed mb-3">
            {t.booking.sectionSubtitle}
          </p>
          <p className="inline-flex items-center justify-center gap-2 text-xs text-cyan-300">
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span>{t.booking.privacyNote}</span>
          </p>
        </div>

        <div className="bg-[#121B27] border border-slate-800 rounded-2xl p-6 sm:p-8 lg:p-10">
          {!confirmation ? (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold text-slate-300 mb-2"
                  >
                    {t.booking.nameLabel}
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t.booking.namePlaceholder}
                    className="w-full bg-[#0B121B] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold text-slate-300 mb-2"
                  >
                    {t.booking.phoneLabel}
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder={t.booking.phonePlaceholder}
                    className="w-full bg-[#0B121B] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-branch"
                    className="block text-xs font-semibold text-slate-300 mb-2"
                  >
                    {t.booking.branchLabel}
                  </label>
                  <select
                    id="booking-branch"
                    value={branchId}
                    onChange={(e) => onBranchChange(e.target.value)}
                    className="w-full bg-[#0B121B] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400"
                  >
                    <option value="ouarzazate">
                      {t.booking.branchOptions.ouarzazate}
                    </option>
                    <option value="ouarzazate-airport">
                      {t.booking.branchOptions['ouarzazate-airport']}
                    </option>
                    <option value="marrakech-airport">
                      {t.booking.branchOptions['marrakech-airport']}
                    </option>
                    <option value="agadir-airport">
                      {t.booking.branchOptions['agadir-airport']}
                    </option>
                    <option value="all-morocco">
                      {t.booking.branchOptions['all-morocco']}
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-car"
                    className="block text-xs font-semibold text-slate-300 mb-2"
                  >
                    {t.booking.carLabel}
                  </label>
                  <select
                    id="booking-car"
                    value={selectedCar?.id || ''}
                    onChange={(e) => onSelectedCarChange(e.target.value)}
                    className="w-full bg-[#0B121B] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400"
                  >
                    {cars.map((car) => (
                      <option key={car.id} value={car.id}>
                        {car.name} ({car.modelYear}) — {car.pricePerDay}{' '}
                        {t.fleet.currency}/{t.fleet.perDay}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-pickup"
                    className="block text-xs font-semibold text-slate-300 mb-2"
                  >
                    {t.booking.pickupLabel}
                  </label>
                  <input
                    id="booking-pickup"
                    type="date"
                    required
                    value={pickupDate}
                    onChange={(e) => {
                      const next = e.target.value;
                      onPickupDateChange(next);
                      if (returnDate && next > returnDate) {
                        onReturnDateChange(next);
                      }
                    }}
                    className="w-full bg-[#0B121B] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white tabular-nums focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-return"
                    className="block text-xs font-semibold text-slate-300 mb-2"
                  >
                    {t.booking.returnLabel}
                  </label>
                  <input
                    id="booking-return"
                    type="date"
                    required
                    min={pickupDate}
                    value={returnDate}
                    onChange={(e) => onReturnDateChange(e.target.value)}
                    className="w-full bg-[#0B121B] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white tabular-nums focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-semibold text-slate-300 mb-2"
                >
                  {t.booking.notesLabel}
                </label>
                <input
                  id="booking-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.booking.notesPlaceholder}
                  className="w-full bg-[#0B121B] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-950/70 border border-rose-800 px-4 py-3 text-sm text-rose-200"
                >
                  {errorMsg}
                </div>
              )}

              {/* Estimate Summary & Submit Bar */}
              <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-6">
                  <div>
                    <span className="block text-xs text-slate-400">
                      {t.booking.daysLabel}
                    </span>
                    <span className="text-lg font-bold text-white tabular-nums">
                      {rentalDays}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-400">
                      {t.booking.estimatedTotalLabel}
                    </span>
                    <span className="text-xl font-extrabold text-cyan-300 tabular-nums">
                      {estimatedTotal} {t.fleet.currency}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-60 text-slate-950 font-extrabold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {submitting ? t.booking.submittingBtn : t.booking.submitBtn}
                  </span>
                </button>
              </div>
            </form>
          ) : (
            /* Personal Booking Confirmation ONLY for the requesting customer */
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-800">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                    {t.booking.confirmation.title}
                  </h3>
                  <p className="text-sm text-slate-300 mt-1">
                    {t.booking.confirmation.subtitle}
                  </p>
                </div>
                <div className="text-start sm:text-end shrink-0">
                  <span className="block text-xs text-slate-400">
                    {t.booking.confirmation.refLabel}
                  </span>
                  <span className="font-mono text-base font-bold text-cyan-300 tabular-nums">
                    {confirmation.referenceCode}
                  </span>
                </div>
              </div>

              {/* Clean Formatted WhatsApp Message Preview */}
              <div className="bg-[#0B121B] border border-slate-800 rounded-xl p-4 sm:p-5">
                <pre className="whitespace-pre-wrap font-sans text-sm text-slate-200 leading-relaxed">
                  {whatsappMessage}
                </pre>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm sm:text-base transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.booking.confirmation.whatsappBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-700 hover:border-slate-500 text-slate-200 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>
                    {copied
                      ? t.booking.confirmation.copiedBtn
                      : t.booking.confirmation.copyBtn}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmation(null)}
                  className="px-4 py-3.5 text-sm font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t.booking.confirmation.newRequestBtn}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
