import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { HiX, HiArrowLeft, HiArrowRight } from 'react-icons/hi';

const filters = ['Tutti', 'Residenziale', 'Commerciale', 'Ospitalità'];

const items = [
  {
    id: 1,
    title: 'Cucina Contemporanea',
    category: 'Residenziale',
    location: 'Brescia',
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Suite Alberghiera',
    category: 'Ospitalità',
    location: 'Lago di Garda',
    img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Arredamento Boutique',
    category: 'Commerciale',
    location: 'Milano',
    img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'Soggiorno su Misura',
    category: 'Residenziale',
    location: 'Rovato (BS)',
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    title: 'Bar & Lounge Design',
    category: 'Ospitalità',
    location: 'Bergamo',
    img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    title: 'Cabina Armadio',
    category: 'Residenziale',
    location: 'Chiari (BS)',
    img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    title: 'Ristorante Gourmet',
    category: 'Ospitalità',
    location: 'Franciacorta',
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 8,
    title: 'Libreria Studio',
    category: 'Residenziale',
    location: 'Brescia',
    img: 'https://images.unsplash.com/photo-1481277542470-605612bd2d61?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 9,
    title: 'Showroom Arredamento',
    category: 'Commerciale',
    location: 'Rovato (BS)',
    img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
  },
];

export default function Portfolio() {
  const [active, setActive]   = useState('Tutti');
  const [lightbox, setLightbox] = useState(null);
  const [titleRef, titleInView] = useInView();

  const filtered = active === 'Tutti' ? items : items.filter((it) => it.category === active);

  const openLightbox = (item) => setLightbox(item);
  const closeLightbox = () => setLightbox(null);
  const prev = () => {
    const idx = filtered.findIndex((it) => it.id === lightbox.id);
    setLightbox(filtered[(idx - 1 + filtered.length) % filtered.length]);
  };
  const next = () => {
    const idx = filtered.findIndex((it) => it.id === lightbox.id);
    setLightbox(filtered[(idx + 1) % filtered.length]);
  };

  return (
    <section id="portfolio" className="bg-cream py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <div
          ref={titleRef}
          className={`text-center mb-12 transition-all duration-700 ${
            titleInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="section-label">Le nostre realizzazioni</p>
          <span className="block w-10 h-px bg-gold-500 mx-auto my-5" />
          <h2 className="section-title">Portfolio</h2>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-6 py-2.5 text-xs tracking-[0.2em] uppercase font-sans transition-all duration-300 ${
                active === f
                  ? 'bg-wood-900 text-white'
                  : 'bg-white text-wood-600 border border-wood-200 hover:border-wood-500 hover:text-wood-900'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item, i) => (
            <button
              key={item.id}
              onClick={() => openLightbox(item)}
              className={`relative group overflow-hidden aspect-[4/3] transition-all duration-500 ${
                titleInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-wood-950/0 group-hover:bg-wood-950/75 transition-all duration-500 flex flex-col items-start justify-end p-6">
                <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                  <span className="section-label text-gold-400 mb-2 block">{item.category}</span>
                  <h3 className="font-serif text-white text-xl font-normal">{item.title}</h3>
                  <p className="text-white/60 text-xs font-light mt-1">{item.location}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <button
            onClick={() => document.getElementById('contatti')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-outline-dark"
          >
            Parlaci del tuo progetto
          </button>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-wood-950/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
          >
            <HiX size={28} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 md:left-8 text-white/70 hover:text-gold-400 transition-colors"
          >
            <HiArrowLeft size={28} />
          </button>
          <div
            className="max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.img}
              alt={lightbox.title}
              className="w-full max-h-[70vh] object-cover"
            />
            <div className="mt-4 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-white text-xl">{lightbox.title}</h3>
                <p className="text-white/50 text-sm font-light mt-1">{lightbox.location}</p>
              </div>
              <span className="section-label text-gold-400">{lightbox.category}</span>
            </div>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 md:right-8 text-white/70 hover:text-gold-400 transition-colors"
          >
            <HiArrowRight size={28} />
          </button>
        </div>
      )}
    </section>
  );
}
