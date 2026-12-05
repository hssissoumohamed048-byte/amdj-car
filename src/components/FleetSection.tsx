import { useState } from 'react';
import { Car, ChevronLeft, ChevronRight } from 'lucide-react';
import type { CarCategory, CarItem, Language } from '../types/rental';
import type { TranslationDictionary } from '../i18n/translations';

interface FleetSectionProps {
  cars: CarItem[];
  language: Language;
  t: TranslationDictionary;
  onSelectCarForBooking: (carId: string) => void;
}

type FilterOption = 'all' | CarCategory;

export function FleetSection({
  cars,
  language,
  t,
  onSelectCarForBooking,
}: FleetSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [photoIndexes, setPhotoIndexes] = useState<Record<string, number>>({});
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const filters: { id: FilterOption; label: string }[] = [
    { id: 'all', label: t.fleet.filterAll },
    { id: 'economy', label: t.fleet.filterEconomy },
    { id: 'suv', label: t.fleet.filterSuv },
    { id: 'sedan', label: t.fleet.filterSedan },
    { id: 'compact', label: t.fleet.filterCompact },
  ];

  const filteredCars =
    filter === 'all' ? cars : cars.filter((car) => car.category === filter);

  const cyclePhoto = (carId: string, total: number, delta: number) => {
    setPhotoIndexes((prev) => {
      const current = prev[carId] ?? 0;
      const next = (current + delta + total) % total;
      return { ...prev, [carId]: next };
    });
  };

  return (
    <section id="fleet" className="py-16 lg:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
              {t.fleet.sectionTitle}
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              {t.fleet.sectionSubtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Vehicle Categories"
            className="flex flex-wrap items-center gap-1.5 bg-slate-200/75 p-1 rounded-xl self-start lg:self-auto"
          >
            {filters.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Vehicle Cards Grid */}
        {filteredCars.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-slate-600">
            {t.fleet.emptyState}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCars.map((car) => {
              const images = car.images.length > 0 ? car.images : [''];
              const activeIdx = (photoIndexes[car.id] ?? 0) % images.length;
              const activeUrl = images[activeIdx];
              const hasFailed = !activeUrl || imgErrors[activeUrl];

              const transmissionLabel =
                car.transmission === 'automatic'
                  ? t.fleet.automatic
                  : t.fleet.manual;
              const fuelLabel =
                car.fuel === 'petrol'
                  ? t.fleet.petrol
                  : car.fuel === 'hybrid'
                    ? t.fleet.hybrid
                    : t.fleet.diesel;

              return (
                <article
                  key={car.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    {/* Real Car Photo Viewport */}
                    <div className="relative aspect-[4/3] bg-slate-900 overflow-hidden">
                      {!hasFailed ? (
                        <img
                          src={activeUrl}
                          alt={`${car.name} ${car.modelYear}`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImgErrors((prev) => ({
                              ...prev,
                              [activeUrl]: true,
                            }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 text-slate-300 p-4">
                          <Car className="w-10 h-10 text-cyan-400 mb-2" />
                          <span className="text-sm font-semibold">{car.name}</span>
                        </div>
                      )}

                      {images.length > 1 && (
                        <>
                          <button
                            type="button"
                            aria-label="Previous photo"
                            onClick={() => cyclePhoto(car.id, images.length, -1)}
                            className="absolute start-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-slate-950/75 hover:bg-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            aria-label="Next photo"
                            onClick={() => cyclePhoto(car.id, images.length, 1)}
                            className="absolute end-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-slate-950/75 hover:bg-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                          <div className="absolute bottom-2.5 end-2.5 px-2 py-0.5 rounded bg-slate-950/80 text-white text-xs font-medium tabular-nums">
                            {activeIdx + 1}/{images.length}
                          </div>
                        </>
                      )}
                    </div>

                    {/* Car Body */}
                    <div className="p-5 sm:p-6">
                      {/* Unboxed Metadata Kicker (Zero-Pill Rule) */}
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500 mb-1.5">
                        <span>
                          {car.modelYear}
                          {car.badge?.[language] ? ` · ${car.badge[language]}` : ''}
                        </span>
                        <span
                          className={
                            car.available ? 'text-cyan-700' : 'text-amber-700'
                          }
                        >
                          {car.available ? t.fleet.available : t.fleet.unavailable}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 mb-2">
                        {car.name}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-2">
                        {car.description[language]}
                      </p>

                      {/* Unboxed Specs Row */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-600 pb-4 border-b border-slate-100">
                        <span>{transmissionLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{fuelLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {car.seats} {t.fleet.seatsLabel}
                        </span>
                        {car.airConditioned && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{t.fleet.acLabel}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Price & Action Footer */}
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-2xl font-extrabold text-slate-900 tabular-nums">
                        {car.pricePerDay}{' '}
                        <span className="text-sm font-bold text-cyan-700">
                          {t.fleet.currency}
                        </span>
                      </span>
                      <span className="block text-xs text-slate-500">
                        / {t.fleet.perDay}
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={!car.available}
                      onClick={() => onSelectCarForBooking(car.id)}
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        car.available
                          ? 'bg-slate-900 hover:bg-cyan-600 text-white'
                          : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      {t.fleet.bookThisCar}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
