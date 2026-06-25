import { useState, useEffect } from 'react';
import { useInView } from '../hooks/useInView';
import { HiStar } from 'react-icons/hi';
import { TbBrandGoogle } from 'react-icons/tb';

const testimonials = [
  {
    name: 'Marco B.',
    location: 'Brescia',
    rating: 5,
    text: 'Un lavoro eccezionale! La cucina realizzata da Pea Wood Design è esattamente come la sognavo. Meticolosi, precisi e sempre disponibili. Ogni dettaglio curato fino alla perfezione.',
    source: 'google',
  },
  {
    name: 'Giulia R.',
    location: 'Bergamo',
    rating: 5,
    text: 'Abbiamo arredato il nostro ristorante con loro e il risultato è straordinario. Professionalità e qualità artigianale di altissimo livello. I clienti ci fanno i complimenti ogni giorno.',
    source: 'google',
  },
  {
    name: 'Andrea & Chiara M.',
    location: 'Chiari (BS)',
    rating: 5,
    text: 'Libreria e cabina armadio su misura, realizzate con una cura del dettaglio impressionante. Hanno trasformato la nostra casa. Lo consigliamo a chiunque voglia qualcosa di unico.',
    source: 'google',
  },
  {
    name: 'Laura C.',
    location: 'Rovato',
    rating: 5,
    text: 'Finalmente un artigiano affidabile che rispetta i tempi e mantiene le promesse sulla qualità. Il nostro negozio è elegantissimo grazie a loro. Torneremo sicuramente!',
    source: 'private',
  },
  {
    name: 'Roberto F.',
    location: 'Lago di Garda',
    rating: 5,
    text: 'Per il nostro hotel abbiamo scelto Pea Wood Design e non avremmo potuto fare scelta migliore. Le camere hanno un\'atmosfera calda e raffinata che i nostri ospiti adorano.',
    source: 'google',
  },
];

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <HiStar key={i} size={16} className="text-gold-400" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent]   = useState(0);
  const [paused, setPaused]     = useState(false);
  const [titleRef, titleInView] = useInView();

  useEffect(() => {
    if (paused) return;
    const id = setInterval(
      () => setCurrent((c) => (c + 1) % testimonials.length),
      5000
    );
    return () => clearInterval(id);
  }, [paused]);

  const goTo = (i) => {
    setCurrent(i);
    setPaused(true);
    setTimeout(() => setPaused(false), 8000);
  };

  const t = testimonials[current];

  return (
    <section className="bg-cream py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="section-label">La voce dei nostri clienti</p>
          <span className="block w-10 h-px bg-gold-500 mx-auto my-5" />
          <h2 className="section-title">Testimonianze</h2>
        </div>

        {/* Main testimonial */}
        <div className="max-w-4xl mx-auto">
          <div
            key={current}
            className="text-center"
            style={{ animation: 'fadeIn 0.6s ease-out' }}
          >
            {/* Large quote mark */}
            <div className="font-serif text-8xl text-gold-400/25 leading-none select-none mb-2">
              &ldquo;
            </div>

            <Stars count={t.rating} />

            <blockquote className="font-serif text-xl md:text-2xl text-wood-800 italic font-light leading-relaxed mt-6 mb-8">
              {t.text}
            </blockquote>

            <div className="flex flex-col items-center gap-2">
              <p className="font-sans font-light text-wood-900 tracking-wide">{t.name}</p>
              <p className="font-sans text-xs text-wood-400 tracking-[0.2em] uppercase">{t.location}</p>
              {t.source === 'google' && (
                <div className="flex items-center gap-1.5 mt-1">
                  <TbBrandGoogle size={14} className="text-wood-400" />
                  <span className="font-sans text-xs text-wood-400">Google Review</span>
                </div>
              )}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`transition-all duration-300 ${
                  i === current
                    ? 'w-8 h-1 bg-gold-500'
                    : 'w-2 h-1 bg-wood-300 hover:bg-wood-500'
                }`}
                aria-label={`Testimonianza ${i + 1}`}
              />
            ))}
          </div>

          {/* All reviews link */}
          <div className="text-center mt-10">
            <a
              href="https://www.google.com/maps/search/Pea+Wood+Design+Rovato"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-wood-500 hover:text-gold-600 text-sm font-light tracking-wide transition-colors duration-300"
            >
              <TbBrandGoogle size={16} />
              <span>Leggi tutte le recensioni su Google</span>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
