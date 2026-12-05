import { useState } from 'react';
import { Clock, MapPin, Plane } from 'lucide-react';
import type { AgencySettings, Language } from '../types/rental';
import type { TranslationDictionary } from '../i18n/translations';

interface BranchesAndAboutSectionProps {
  settings: AgencySettings;
  language: Language;
  t: TranslationDictionary;
}

export function BranchesAndAboutSection({
  settings,
  language,
  t,
}: BranchesAndAboutSectionProps) {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  return (
    <section
      id="branches"
      className="py-16 lg:py-20 bg-white border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Branches Grid */}
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            {t.branches.sectionTitle}
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            {t.branches.sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {settings.branches.map((branch) => {
            const failed = !branch.image || imgErrors[branch.image];
            return (
              <div
                key={branch.id}
                className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/9] bg-slate-900 overflow-hidden">
                  {!failed ? (
                    <img
                      src={branch.image}
                      alt={`${branch.city[language]} - ${branch.district[language]}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [branch.image]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-800 text-cyan-400">
                      <MapPin className="w-10 h-10" />
                    </div>
                  )}
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-xl font-extrabold text-slate-900">
                      {branch.city[language]}
                    </h3>
                    <span className="text-xs font-bold text-cyan-700">
                      {branch.district[language]}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm text-slate-700 pt-1">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-cyan-700 shrink-0 mt-0.5" />
                      <span>{branch.address[language]}</span>
                    </p>
                    <p className="flex items-start gap-2.5">
                      <Plane className="w-4 h-4 text-cyan-700 shrink-0 mt-0.5" />
                      <span>{branch.airportCoverage[language]}</span>
                    </p>
                    <p className="flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-cyan-700 shrink-0 mt-0.5" />
                      <span>{branch.hours[language]}</span>
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* About Us & Editorial Commitments */}
        <div className="pt-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold text-cyan-700 mb-2">
              {t.branches.aboutLabel}
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              {settings.aboutTitle[language]}
            </h3>
            <p className="text-slate-600 leading-relaxed">
              {settings.aboutBody[language]}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {t.branches.commitments.map((item) => (
              <div
                key={item.num}
                className="p-5 rounded-xl border border-slate-200 bg-slate-50/70"
              >
                <span className="text-xs font-bold text-cyan-700 tabular-nums">
                  {item.num}.
                </span>
                <h4 className="text-base font-bold text-slate-900 mt-1 mb-1.5">
                  {item.title}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
