'use client';
import { useEffect, useState } from 'react';
import { Lightbulb } from 'lucide-react';

const tips = [
  "A jól strukturált bérszámfejtés akár 10-15%-os megtakarítást is jelenthet az adóterhek optimalizálásával.",
  "A digitális könyvelés nem csak gyorsabb, de környezetkímélőbb és bármikor visszakereshetőbb is.",
  "Egy tapasztalt könyvelő már a vállalkozás alapításakor segíthet elkerülni a későbbi bírságokat.",
  "A kettős könyvvitel nem teher, hanem egy precíz tükör a vállalkozása valódi értékéről."
];

const INTERVAL_MS = 6000;

export default function TrustTips() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % tips.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="w-full py-12 bg-blue-600/5 border-y border-blue-500/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <div className="flex items-center gap-4 shrink-0">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
              <Lightbulb className="w-6 h-6" />
            </div>
            <h5 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-widest">Tudta-e?</h5>
          </div>

          {/* Minden idézet ugyanabban a rácscellában áll: a doboz a leghosszabbhoz igazodik,
              egyszerre csak egy látszik, így mobilon sem csúsznak egymásra. */}
          <div className="flex-1 w-full grid" aria-live="polite">
            {tips.map((tip, idx) => (
              <p
                key={idx}
                aria-hidden={idx !== active}
                data-testid="trust-tip"
                className={`[grid-area:1/1] self-center text-center md:text-left text-slate-800 dark:text-slate-300 text-base md:text-lg font-medium italic transition-opacity duration-700 ${
                  idx === active ? 'opacity-100' : 'opacity-0'
                }`}
              >
                &quot;{tip}&quot;
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
