import { Instagram, Lock, Mail, MessageCircle, Phone } from 'lucide-react';
import type { AgencySettings } from '../types/rental';
import type { TranslationDictionary } from '../i18n/translations';
import { buildTelUrl, buildWhatsAppUrl } from '../utils/whatsapp';

interface ContactAndFooterProps {
  settings: AgencySettings;
  t: TranslationDictionary;
  onOpenAdmin: () => void;
}

export function ContactAndFooter({
  settings,
  t,
  onOpenAdmin,
}: ContactAndFooterProps) {
  const waPrimaryHref = buildWhatsAppUrl(settings.whatsappPrimary, '');
  const waSecondaryHref = buildWhatsAppUrl(settings.whatsappSecondary, '');

  return (
    <>
      <section
        id="contact"
        className="py-16 lg:py-20 bg-white border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              {t.contact.sectionTitle}
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              {t.contact.sectionSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Phone Line 1 */}
            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-bold text-cyan-700 mb-1.5">
                  {t.contact.line1Label}
                </p>
                <p
                  dir="ltr"
                  className="text-xl font-extrabold text-slate-900 tabular-nums"
                >
                  {settings.phonePrimary}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={buildTelUrl(settings.phonePrimary)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{t.contact.callBtn}</span>
                </a>
                <a
                  href={waPrimaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
              </div>
            </div>

            {/* Phone Line 2 */}
            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-bold text-cyan-700 mb-1.5">
                  {t.contact.line2Label}
                </p>
                <p
                  dir="ltr"
                  className="text-xl font-extrabold text-slate-900 tabular-nums"
                >
                  {settings.phoneSecondary}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={buildTelUrl(settings.phoneSecondary)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{t.contact.callBtn}</span>
                </a>
                <a
                  href={waSecondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
              </div>
            </div>

            {/* Official Email */}
            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-bold text-cyan-700 mb-1.5">
                  {t.contact.emailLabel}
                </p>
                <p
                  dir="ltr"
                  className="text-base sm:text-lg font-extrabold text-slate-900 break-all"
                >
                  {settings.email}
                </p>
                <p dir="ltr" className="text-xs text-slate-600 mt-1">
                  {settings.website}
                </p>
              </div>
              <div>
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 hover:border-slate-500 text-slate-800 text-xs font-bold transition-colors whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span dir="ltr">{settings.email}</span>
                </a>
              </div>
            </div>

            {/* Official Instagram */}
            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs font-bold text-cyan-700 mb-1.5">
                  {t.contact.instagramLabel}
                </p>
                <p
                  dir="ltr"
                  className="text-xl font-extrabold text-slate-900 tracking-tight"
                >
                  @{settings.instagramHandle}
                </p>
                <p dir="ltr" className="text-xs text-slate-600 mt-1">
                  instagram.com/{settings.instagramHandle}
                </p>
              </div>
              <div>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-cyan-700 text-white text-xs font-bold transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>{t.contact.instagramBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#070B10] text-slate-400 border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-3 text-center sm:text-start">
            <span className="font-bold text-slate-200">{settings.brandName}</span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.cities}</span>
            <span aria-hidden="true">·</span>
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-semibold"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{settings.instagramHandle}</span>
            </a>
            <span aria-hidden="true">·</span>
            <span>{t.footer.rights}</span>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
          >
            <Lock className="w-3 h-3" />
            <span>{t.footer.ownerPortal}</span>
          </button>
        </div>
      </footer>
    </>
  );
}
