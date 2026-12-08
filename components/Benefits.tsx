import React from 'react';
import { TranslationData } from '../types';
import { Heart, Leaf, Eye } from 'lucide-react';

interface BenefitsProps {
  t: TranslationData['benefits'];
}

export const Benefits: React.FC<BenefitsProps> = ({ t }) => {
  const icons = [Heart, Leaf, Eye];

  return (
    <section className="relative bg-pacha-sand py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center md:mb-20">
          <span className="mb-4 flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-pacha-leaf">
            <span className="hidden h-px w-10 bg-pacha-leaf/50 sm:block" />
            {t.subtitle}
            <span className="hidden h-px w-10 bg-pacha-leaf/50 sm:block" />
          </span>
          <h2 className="font-serif text-4xl font-bold leading-[1.1] text-pacha-earth md:text-5xl">
            {t.title}
          </h2>
        </div>

        <div className="grid divide-y divide-pacha-earth/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {t.items.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <div key={index} className="group flex flex-col items-center px-6 py-10 text-center md:px-10 md:py-2">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-pacha-gold/50 bg-white/60 transition-all duration-500 group-hover:border-pacha-gold group-hover:bg-white group-hover:shadow-lg">
                  <Icon className="h-7 w-7 text-pacha-earth transition-colors duration-500 group-hover:text-pacha-gold" strokeWidth={1.5} />
                </div>
                <h3 className="mb-3 font-serif text-2xl font-bold leading-tight text-pacha-stone">
                  {item.title}
                </h3>
                <p className="max-w-xs leading-relaxed text-pacha-earth/80">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
