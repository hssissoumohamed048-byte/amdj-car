import { useState } from 'react';
import { ChevronDown, FileText } from 'lucide-react';
import type { FaqItem, Language, RentalTermItem } from '../types/rental';
import type { TranslationDictionary } from '../i18n/translations';

interface TermsAndFaqSectionProps {
  terms: RentalTermItem[];
  termsNote: string;
  faqs: FaqItem[];
  language: Language;
  t: TranslationDictionary;
}

export function TermsAndFaqSection({
  terms,
  termsNote,
  faqs,
  language,
  t,
}: TermsAndFaqSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    faqs[0]?.id || null
  );

  return (
    <section id="terms-faq" className="py-16 lg:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            {t.termsFaq.sectionTitle}
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            {t.termsFaq.sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Rental Terms Column */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-6">
              <FileText className="w-5 h-5 text-cyan-700 shrink-0" />
              <h3 className="text-xl font-extrabold text-slate-900">
                {t.termsFaq.termsHeading}
              </h3>
            </div>

            <div className="space-y-5">
              {terms.map((term, idx) => (
                <div
                  key={term.id}
                  className="pb-5 border-b border-slate-100 last:border-b-0 last:pb-0"
                >
                  <h4 className="text-base font-bold text-slate-900 mb-1.5">
                    <span className="text-cyan-700 tabular-nums me-2">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    {term.title[language]}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {term.description[language]}
                  </p>
                </div>
              ))}
            </div>

            {termsNote && (
              <div className="mt-6 pt-5 border-t border-slate-200 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {termsNote}
              </div>
            )}
          </div>

          {/* FAQ Accordion Column */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-extrabold text-slate-900 mb-6">
              {t.termsFaq.faqHeading}
            </h3>

            <div className="divide-y divide-slate-100">
              {faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-4 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))
                      }
                      className="w-full flex items-center justify-between gap-4 text-start py-1 font-bold text-slate-900 hover:text-cyan-700 transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base">
                        {faq.question[language]}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-cyan-700' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {faq.answer[language]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
