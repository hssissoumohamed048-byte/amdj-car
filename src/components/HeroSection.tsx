import { useState } from 'react';
import { ArrowRight, ArrowLeft, Calendar, Car, MapPin } from 'lucide-react';
import type { AgencySettings, Language } from '../types/rental';
import type { TranslationDictionary } from '../i18n/translations';

interface HeroSectionProps {
  settings: AgencySettings;
  language: Language;
  t: TranslationDictionary;
  quickBranch: string;
  quickPickup: string;
  quickReturn: string;
  onQuickBranchChange: (val: string) => void;
  onQuickPickupChange: (val: string) => void;
  onQuickReturnChange: (val: string) => void;
  onQuickContinue: () => void;
}

export function HeroSection({
  settings,
  language,
  t,
  quickBranch,
  quickPickup,
  quickReturn,
  onQuickBranchChange,
  onQuickPickupChange,
  onQuickReturnChange,
  onQuickContinue,
}: HeroSectionProps) {
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);

  const isRtl = language === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const heroImageUrl = settings.promoBannerUrl;
  const heroImgError = Boolean(heroImageUrl && failedImageUrl === heroImageUrl);

  return (
    <section
      id="top"
      className="bg-gradient-to-b from-[#060E23] via-[#09142B] to-[#0B121B] text-white border-b border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Copy Column - Unobstructed, Full Legibility */}
          <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-cyan-400 mb-4">
                {t.hero.kicker}
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-slate-50 leading-[1.22] mb-5 [text-wrap:balance]">
                {settings.heroTitle[language]}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-8">
                {settings.heroSubtitle[language]}
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-8">
                <a
                  href="#booking"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowIcon className="w-4 h-4" />
                </a>

                <a
                  href="#fleet"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-slate-700 hover:border-slate-500 text-slate-100 hover:text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap shrink-0"
                >
                  {t.hero.secondaryCta}
                </a>
              </div>
            </div>

            {/* Proof Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800/90 text-xs sm:text-sm text-slate-300">
              {t.hero.proofItems.map((item) => (
                <div key={item} className="font-medium leading-snug">
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Fixed Visual Column - Non-switchable for visitors; customizable only via Owner Dashboard */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[400px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-slate-800 bg-[#050C22] flex items-center justify-center">
              {heroImageUrl && !heroImgError ? (
                <img
                  src={heroImageUrl}
                  alt={settings.brandName}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedImageUrl(heroImageUrl)}
                  className="w-full h-full max-h-[480px] object-contain bg-[#050C22]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 text-slate-400 p-6">
                  <Car className="w-12 h-12 text-cyan-400 mb-2" />
                  <span className="font-semibold text-slate-200">
                    {settings.brandName}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quick Availability Strip */}
        <div className="mt-8 bg-[#101A30]/90 border border-slate-800 rounded-2xl p-4 sm:p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 mb-1.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>{t.hero.quickBranch}</span>
              </label>
              <select
                value={quickBranch}
                onChange={(e) => onQuickBranchChange(e.target.value)}
                className="w-full bg-[#091224] border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
              >
                <option value="ouarzazate">{t.booking.branchOptions.ouarzazate}</option>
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
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 mb-1.5">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                <span>{t.hero.quickPickup}</span>
              </label>
              <input
                type="date"
                value={quickPickup}
                onChange={(e) => onQuickPickupChange(e.target.value)}
                className="w-full bg-[#091224] border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white tabular-nums focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 mb-1.5">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                <span>{t.hero.quickReturn}</span>
              </label>
              <input
                type="date"
                value={quickReturn}
                min={quickPickup}
                onChange={(e) => onQuickReturnChange(e.target.value)}
                className="w-full bg-[#091224] border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white tabular-nums focus:outline-none focus:border-cyan-400"
              />
            </div>

            <button
              type="button"
              onClick={onQuickContinue}
              className="w-full py-2.5 px-5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.hero.quickSubmit}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
