import { useInView } from '../hooks/useInView';
import { HiArrowRight } from 'react-icons/hi';

const categories = [
  {
    label: 'Residenziale',
    title: 'La casa su misura\nche hai sempre sognato',
    items: ['Cucine', 'Bagni', 'Armadi & Cabine', 'Librerie', 'Tavoli & Sedie', 'Soggiorni'],
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Commerciale',
    title: 'Spazi commerciali\nche comunicano eleganza',
    items: ['Negozi & Boutique', 'Showroom', 'Uffici', 'Spazi espositivi', 'Banconi', 'Scaffalature'],
    img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Ospitalità',
    title: 'Ambienti di lusso\nper l\'accoglienza',
    items: ['Hotel & Resort', 'Ristoranti', 'Bar & Lounge', 'Suite', 'Reception', 'Spa'],
    img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80',
  },
];

export default function Products() {
  const [titleRef, titleInView] = useInView();
  const [gridRef, gridInView]   = useInView();

  return (
    <section id="prodotti" className="bg-wood-100 py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="section-label">Settori di intervento</p>
          <span className="block w-10 h-px bg-gold-500 mx-auto my-5" />
          <h2 className="section-title">I Nostri Prodotti</h2>
        </div>

        {/* Category cards */}
        <div ref={gridRef} className="grid lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <div
              key={cat.label}
              className={`group relative overflow-hidden cursor-pointer transition-all duration-700 ${
                gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
              onClick={() =>
                document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              {/* Image */}
              <div className="relative h-[450px] overflow-hidden">
                <img
                  src={cat.img}
                  alt={cat.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-wood-950/90 via-wood-950/40 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <span className="section-label text-gold-400 mb-3">{cat.label}</span>
                  <h3 className="font-serif text-white text-2xl font-normal leading-tight mb-5 whitespace-pre-line">
                    {cat.title}
                  </h3>

                  {/* Items list */}
                  <ul className="space-y-1 mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-white/70 text-sm font-light">
                        <span className="w-1 h-1 rounded-full bg-gold-400 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-2 text-gold-400 text-xs tracking-[0.2em] uppercase font-sans">
                    <span>Scopri</span>
                    <HiArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
