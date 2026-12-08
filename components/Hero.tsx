
import React from 'react';
import { Link } from 'react-router-dom';
import { TranslationData, Language } from '../types';
import { IMAGES } from '../constants';
import { ArrowRight, ArrowUpRight, Calendar, ChevronDown, Flower, MapPin } from 'lucide-react';

interface HeroProps {
  t: TranslationData['hero'];
  lang?: Language;
  retreatPrice?: string;
  servicesLabel?: string;
}

// Shared card styling: a fine light border and a soft, deep shadow
const cardClasses =
  "group relative block overflow-hidden rounded-2xl border border-white/40 bg-pacha-stone " +
  "shadow-[0_20px_45px_-15px_rgba(0,0,0,0.7)] transition-all duration-500 " +
  "hover:-translate-y-1 hover:border-pacha-gold/80 hover:shadow-[0_24px_50px_-15px_rgba(232,185,35,0.35)] " +
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-pacha-gold";

const imageClasses =
  "absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105";

interface TeaserCardProps {
  to: string;
  image: string;
  alt: string;
  label: string;
  title: string;
  meta: string;
  icon: React.ReactNode;
  badge?: string;
}

const TeaserCard: React.FC<TeaserCardProps> = ({ to, image, alt, label, title, meta, icon, badge }) => (
  <Link to={to} className={`${cardClasses} h-56`}>
    <img
      src={image}
      onError={(e) => { e.currentTarget.src = IMAGES.hero; }}
      alt={alt}
      className={imageClasses}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/5" />

    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-sm transition-all duration-500 group-hover:border-pacha-gold group-hover:bg-pacha-gold group-hover:text-pacha-stone">
      <ArrowUpRight className="h-4 w-4" />
    </span>

    <div className="absolute inset-x-0 bottom-0 p-5 text-left">
      <span className="block text-[10px] font-bold uppercase tracking-[0.28em] text-pacha-gold drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
        {label}
      </span>
      <h3 className="mt-1 font-serif text-2xl font-bold leading-[1.1] text-white drop-shadow-lg">
        {title}
      </h3>
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-xs tracking-wide text-white/80">
          {icon}
          {meta}
        </span>
        {badge && (
          <span className="rounded-full border border-pacha-gold/60 px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-pacha-gold">
            {badge}
          </span>
        )}
      </div>
    </div>
  </Link>
);

export const Hero: React.FC<HeroProps> = ({ t, retreatPrice, servicesLabel }) => {
  const y = t.yucatanTeaser;

  return (
    <section id="hero" className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-pacha-stone pt-[34svh] pb-20 md:pt-44 md:pb-28">
      {/* Background Image
          Mobile: one screen tall and framed on Apu Ausangate, fading into the dark section below.
          Desktop: covers the whole hero with a parallax effect. */}
      <div
        className="absolute inset-x-0 top-0 z-0 h-screen bg-cover bg-[80%_center] bg-scroll bg-no-repeat supports-[height:100svh]:h-[100svh] md:inset-0 md:h-auto md:bg-fixed md:bg-center md:supports-[height:100svh]:h-auto"
        style={{ backgroundImage: `url(${IMAGES.hero})` }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(38,32,27,0.65)_0%,rgba(0,0,0,0.08)_14%,rgba(0,0,0,0.2)_30%,rgba(0,0,0,0.55)_46%,rgba(38,32,27,0.88)_72%,#26201B_100%)] md:bg-gradient-to-b md:from-pacha-stone/75 md:via-black/35 md:to-pacha-stone" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">

        {/* Headline */}
        <header className="mx-auto mb-12 max-w-4xl text-center md:mb-16">
          <p className="mb-5 flex animate-fade-up items-center justify-center gap-4 text-[11px] font-bold uppercase tracking-[0.2em] text-pacha-gold drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] sm:text-xs sm:tracking-[0.32em]">
            <span className="hidden h-px w-10 bg-pacha-gold/60 sm:block" />
            {t.eyebrow}
            <span className="hidden h-px w-10 bg-pacha-gold/60 sm:block" />
          </p>
          <h1 className="animate-fade-up font-serif text-4xl font-bold leading-[1.1] text-white drop-shadow-lg [animation-delay:120ms] [text-wrap:balance] md:text-6xl">
            {t.title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-lg font-light leading-relaxed text-white/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)] [animation-delay:240ms] md:text-xl">
            {t.subtitle}
          </p>
          <div className="mt-9 flex animate-fade-up flex-col items-center justify-center gap-4 [animation-delay:360ms] sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-pacha-gold px-9 py-3.5 text-sm font-bold uppercase tracking-[0.2em] text-pacha-stone shadow-xl transition-all duration-300 hover:bg-[#f0c63f] hover:shadow-[0_10px_30px_rgba(232,185,35,0.35)]"
            >
              {t.cta}
            </Link>
            {servicesLabel && (
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/50 px-9 py-3.5 text-sm font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white/10"
              >
                {servicesLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </header>

        {/* Featured: Yucatán gathering */}
        <Link
          to="/yucatan"
          className={`${cardClasses} mb-5 flex min-h-[21rem] animate-fade-up items-end [animation-delay:480ms] md:mb-6 md:min-h-[22rem] md:items-center`}
        >
          <img
            src={IMAGES.cenote1}
            onError={(e) => { e.currentTarget.src = IMAGES.hero; }}
            alt={y.title}
            className={`${imageClasses} object-[center_88%]`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10 md:bg-gradient-to-r md:from-black/85 md:via-black/35 md:to-transparent" />

          <div className="relative z-10 max-w-xl p-6 text-left sm:p-8 md:p-12">
            <span className="inline-block rounded-full border border-pacha-water/60 bg-black/30 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.28em] text-pacha-water backdrop-blur-sm">
              {y.label}
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold leading-[1.1] text-white drop-shadow-lg md:text-4xl">
              {y.title}
            </h2>
            <p className="mt-3 text-base font-light leading-relaxed text-white/85 md:text-lg">
              {y.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs tracking-wide text-white/80">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-pacha-water" />
                {y.location}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-pacha-water" />
                {y.date}
              </span>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 border-b border-pacha-gold/60 pb-1 text-xs font-bold uppercase tracking-[0.22em] text-pacha-gold transition-all duration-300 group-hover:gap-3 group-hover:border-pacha-gold">
              {y.cta}
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </Link>

        {/* Ongoing offerings */}
        <div className="grid animate-fade-up grid-cols-1 gap-5 [animation-delay:600ms] sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          <TeaserCard
            to="/retreat-2day"
            image={IMAGES.mayra}
            alt={t.retreatTeaser.title}
            label={t.retreatTeaser.label}
            title={t.retreatTeaser.title}
            meta={t.retreatTeaser.location}
            icon={<Flower className="h-4 w-4 text-pacha-gold" />}
            badge={retreatPrice}
          />

          <TeaserCard
            to="/ausangate-3day"
            image={IMAGES.ausangate3}
            alt={t.ausangateTeaser.title}
            label={t.ausangateTeaser.label}
            title={t.ausangateTeaser.title}
            meta={t.ausangateTeaser.date}
            icon={<Calendar className="h-4 w-4 text-pacha-gold" />}
          />

          {/* YouTube Video */}
          <div className={`${cardClasses} h-56 sm:col-span-2 lg:col-span-1`}>
            <iframe
              className="absolute left-0 top-0 h-full w-full"
              src="https://www.youtube.com/embed/yfB7mFZmvNs?rel=0"
              title="Hernan Wachuma Ceremony"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 transform animate-bounce lg:block">
        <ChevronDown className="h-8 w-8 text-white/60 drop-shadow-md" />
      </div>
    </section>
  );
};
