import React from 'react';
import { Link } from 'react-router-dom';
import { TranslationData } from '../types';
import { IMAGES, YUCATAN_PHOTO_CREDITS, YUCATAN_PHOTO_LICENSE, getWhatsAppLink } from '../constants';
import { ArrowRight, Calendar, Droplets, MapPin, Users, Waves } from 'lucide-react';
import { Preparation } from './Preparation';

interface YucatanProps {
  t: TranslationData['yucatan'];
  preparation: TranslationData['preparation'];
  ui: TranslationData['ui'];
  contactPhone: string;
}

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.353-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const SectionHeading: React.FC<{ children: React.ReactNode; light?: boolean }> = ({ children, light }) => (
  <div className="mb-12 text-center md:mb-16">
    <h2 className={`font-serif text-4xl font-bold leading-[1.1] md:text-5xl ${light ? 'text-white' : 'text-pacha-earth'}`}>
      {children}
    </h2>
    <div className="mx-auto mt-6 flex items-center justify-center gap-3">
      <span className="h-px w-12 bg-pacha-gold/60" />
      <Droplets className={`h-4 w-4 ${light ? 'text-pacha-water' : 'text-pacha-leaf'}`} strokeWidth={1.5} />
      <span className="h-px w-12 bg-pacha-gold/60" />
    </div>
  </div>
);

export const Yucatan: React.FC<YucatanProps> = ({ t, preparation, ui, contactPhone }) => {
  const landImages = [IMAGES.cenote3, IMAGES.cenote2, IMAGES.cenote4];

  const details = [
    { icon: MapPin, label: ui.location, value: t.details.location },
    { icon: Calendar, label: ui.dates, value: t.details.dates },
    { icon: Users, label: ui.capacity, value: t.details.capacity },
    { icon: Waves, label: ui.theme, value: t.themeValue },
  ];

  return (
    <div className="min-h-screen bg-pacha-sand text-pacha-earth">

      {/* Hero Header - Parallax (Disabled on Mobile) */}
      <div className="relative flex min-h-[92vh] items-center justify-center pb-24 pt-36">
        <div
          className="absolute inset-0 bg-cover bg-[center_70%] bg-scroll bg-no-repeat md:bg-fixed"
          style={{ backgroundImage: `url(${IMAGES.cenote1})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-pacha-stone/80 via-black/30 to-pacha-stone/80" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <p className="mb-5 flex animate-fade-up items-center justify-center gap-4 text-[11px] font-bold uppercase tracking-[0.2em] text-pacha-water sm:text-xs sm:tracking-[0.32em]">
            <span className="hidden h-px w-10 bg-pacha-water/60 sm:block" />
            {t.subtitle}
            <span className="hidden h-px w-10 bg-pacha-water/60 sm:block" />
          </p>
          <h1 className="animate-fade-up font-serif text-4xl font-bold leading-[1.1] text-white drop-shadow-xl [animation-delay:120ms] [text-wrap:balance] md:text-6xl">
            {t.title}
          </h1>
          <p className="mx-auto mt-7 max-w-2xl animate-fade-up text-lg font-light leading-relaxed text-white/90 [animation-delay:240ms] md:text-xl">
            {t.intro}
          </p>
          <div className="mt-10 flex animate-fade-up flex-col items-center justify-center gap-4 [animation-delay:360ms] sm:flex-row">
            <a
              href={getWhatsAppLink(contactPhone)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-[#25D366] px-9 py-3.5 text-sm font-bold uppercase tracking-[0.2em] text-white shadow-[0_10px_25px_rgba(37,211,102,0.3)] transition-all duration-300 hover:bg-[#20ba56]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>{ui.whatsapp}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/50 px-9 py-3.5 text-sm font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white/10"
            >
              {t.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Overview */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">

          {/* Details Card */}
          <aside className="lg:col-span-1">
            <div className="rounded-2xl border border-pacha-earth/10 bg-white p-8 shadow-xl lg:sticky lg:top-32">
              <h3 className="mb-6 font-serif text-2xl font-bold leading-[1.1] text-pacha-earth">{ui.eventDetails}</h3>
              <dl className="divide-y divide-pacha-earth/10">
                {details.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4 py-4 first:pt-0">
                    <Icon className="mt-1 h-5 w-5 flex-shrink-0 text-pacha-leaf" strokeWidth={1.5} />
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-pacha-earth/50">{label}</dt>
                      <dd className="mt-0.5 font-medium text-pacha-stone">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <Link
                to="/contact"
                className="mt-6 block w-full rounded-full bg-pacha-earth py-3.5 text-center text-xs font-bold uppercase tracking-[0.2em] text-white shadow-lg transition-all duration-300 hover:bg-pacha-stone"
              >
                {t.cta}
              </Link>
            </div>
          </aside>

          {/* Description */}
          <div className="lg:col-span-2">
            {t.description.map((paragraph, idx) => (
              <p
                key={idx}
                className={idx === 0
                  ? "mb-8 text-xl font-light leading-relaxed text-pacha-earth md:text-2xl"
                  : "mb-6 text-lg leading-relaxed text-pacha-earth/85"}
              >
                {paragraph}
              </p>
            ))}

            <figure className="mt-12 border-l-2 border-pacha-gold pl-6 md:pl-8">
              <figcaption className="mb-2 font-serif text-2xl font-bold leading-tight text-pacha-earth">
                {t.visionTitle}
              </figcaption>
              <blockquote className="text-lg italic leading-relaxed text-pacha-earth/80">
                {t.visionText}
              </blockquote>
            </figure>
          </div>
        </div>
      </section>

      {/* The Story of the Land */}
      <section className="bg-pacha-stone py-20 text-white md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading light>{t.landTitle}</SectionHeading>

          <div className="grid gap-8 md:grid-cols-3">
            {t.land.map((item, idx) => (
              <article key={idx} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={landImages[idx % landImages.length]}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pacha-stone via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-6 font-serif text-4xl font-bold leading-[1.1] text-pacha-water/90">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="p-6 pt-4 md:p-7 md:pt-4">
                  <h3 className="mb-3 font-serif text-2xl font-bold leading-tight text-pacha-gold">
                    {item.title}
                  </h3>
                  <p className="leading-relaxed text-white/75">
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The Intention */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 md:py-28">
        <SectionHeading>{t.intentionTitle}</SectionHeading>
        {t.intention.map((paragraph, idx) => (
          <p
            key={idx}
            className={idx === 0
              ? "mb-8 text-center text-xl font-light leading-relaxed text-pacha-earth md:text-2xl"
              : "mb-6 text-center text-lg leading-relaxed text-pacha-earth/85"}
          >
            {paragraph}
          </p>
        ))}
      </section>

      {/* The Shape of the Journey */}
      <section className="border-t border-pacha-earth/10 bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading>{t.journeyTitle}</SectionHeading>

          <ol className="grid divide-y divide-pacha-earth/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {t.journey.map((step, idx) => (
              <li key={idx} className="px-2 py-8 text-center md:px-10 md:py-2">
                <span className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-pacha-gold/60 font-serif text-xl font-bold text-pacha-earth">
                  {idx + 1}
                </span>
                <h3 className="mb-3 font-serif text-2xl font-bold leading-tight text-pacha-stone">
                  {step.title}
                </h3>
                <p className="mx-auto max-w-xs leading-relaxed text-pacha-earth/80">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>

          <div className="mx-auto mt-16 max-w-2xl rounded-2xl bg-pacha-sand/60 p-8 text-center md:p-10">
            <p className="text-lg leading-relaxed text-pacha-earth">
              {t.programNote}
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={getWhatsAppLink(contactPhone)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-[#25D366] px-8 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-md transition-all duration-300 hover:bg-[#20ba56]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{ui.whatsapp}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-pacha-earth px-8 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-md transition-all duration-300 hover:bg-pacha-stone"
              >
                {t.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Photo credits (CC BY attribution) */}
          <p className="mx-auto mt-12 max-w-3xl text-center text-xs leading-relaxed text-pacha-earth/50">
            {t.photosLabel}:{' '}
            {YUCATAN_PHOTO_CREDITS.map((credit, idx) => (
              <React.Fragment key={credit.href}>
                {idx > 0 && ' · '}
                <a
                  href={credit.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-pacha-earth/30 underline-offset-2 transition-colors hover:text-pacha-earth"
                >
                  {credit.title}
                </a>
                {' '}({credit.author})
              </React.Fragment>
            ))}
            {' — '}
            <a
              href={YUCATAN_PHOTO_LICENSE.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-pacha-earth/30 underline-offset-2 transition-colors hover:text-pacha-earth"
            >
              {YUCATAN_PHOTO_LICENSE.label}
            </a>
            , Wikimedia Commons
          </p>
        </div>
      </section>

      {/* Preparation Section */}
      <Preparation data={preparation} />
    </div>
  );
};
