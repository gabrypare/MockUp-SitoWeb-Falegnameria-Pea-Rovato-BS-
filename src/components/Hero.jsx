import { useEffect, useState } from 'react';
import { HiArrowDown } from 'react-icons/hi';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const scrollToAbout = () => {
    document.getElementById('chi-siamo')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1588854337221-4cf9fa96059c?auto=format&fit=crop&w=1920&q=80)',
        }}
      />

      {/* Cinematic overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-wood-950/80 via-wood-950/55 to-wood-950/85" />

      {/* Subtle wood-grain texture overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 3px,
            rgba(196,147,63,0.15) 3px,
            rgba(196,147,63,0.15) 4px
          )`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <p
          className={`section-label text-gold-400 mb-6 transition-all duration-1000 delay-300 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Falegnameria artigianale dal 1975 &mdash; Rovato, Brescia
        </p>

        {/* Gold line */}
        <div
          className={`w-14 h-px bg-gold-500 mx-auto mb-8 transition-all duration-1000 delay-500 ${
            loaded ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}
        />

        {/* Main heading */}
        <h1
          className={`font-serif text-4xl md:text-6xl lg:text-7xl text-white font-normal leading-[1.1] mb-6 transition-all duration-1000 delay-700 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          Progettiamo e realizziamo
          <br />
          <em className="italic text-gold-300">l&apos;arredo dei tuoi sogni</em>
        </h1>

        {/* Subheading */}
        <p
          className={`font-sans text-white/70 text-base md:text-lg font-light max-w-2xl mx-auto leading-relaxed mb-12 transition-all duration-1000 delay-1000 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Ogni spazio racconta una storia. Noi la scriviamo in legno, con la cura
          artigianale di chi fa questo lavoro con passione da oltre cinquant&apos;anni.
        </p>

        {/* CTAs */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-1200 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <button
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-gold"
          >
            Scopri i nostri lavori
          </button>
          <button
            onClick={() => document.getElementById('contatti')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-outline-white"
          >
            Richiedi un preventivo
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 hover:text-gold-400 transition-all duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '1.5s' }}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase font-sans">Scorri</span>
        <HiArrowDown size={16} className="animate-bounce" />
      </button>
    </section>
  );
}
