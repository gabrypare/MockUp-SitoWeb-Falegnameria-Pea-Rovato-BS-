import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useInView } from '../hooks/useInView';
import { useTilt } from '../hooks/useTilt';
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi';

function PageHero() {
  return (
    <section className="relative h-[62vh] min-h-[480px] flex items-end pb-20 pt-36">
      <div className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1920&q=80)' }} />
      <div className="absolute inset-0 bg-gradient-to-t from-wood-950 via-wood-950/55 to-wood-950/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-wood-950/40 to-transparent" />
      <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-gold-500/30 pointer-events-none hidden md:block" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-gold-500/30 pointer-events-none hidden md:block" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        <p className="section-label text-gold-400 mb-4">Le nostre realizzazioni</p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-normal leading-tight">Portfolio</h1>
        <div className="flex items-center gap-3 mt-6">
          <div className="w-14 h-px bg-gold-500" />
          <div className="w-2 h-2 rounded-full bg-gold-500/50" />
        </div>
      </div>
    </section>
  );
}

const filters = ['Tutti', 'Residenziale', 'Commerciale', 'Ospitalità'];

const items = [
  { id: 1,  title: 'Cucina in Rovere Naturale',    cat: 'Residenziale', loc: 'Brescia',        desc: 'Cucina su misura in rovere naturale spazzolato, isola centrale e top in marmo bianco Carrara.',        img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80' },
  { id: 2,  title: 'Armadio a Muro in Noce',       cat: 'Residenziale', loc: 'Chiari (BS)',    desc: 'Armadio a muro su misura in noce canaletto con ante scorrevoli specchiate e cassettiere morbide.',     img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80' },
  { id: 3,  title: 'Suite 5 Stelle',               cat: 'Ospitalità',   loc: 'Lago di Garda',  desc: 'Arredamento completo in rovere fumé: testata imbottita su misura, armadio a muro e comodini flottanti.', img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80' },
  { id: 4,  title: 'Libreria a Tutta Parete',      cat: 'Residenziale', loc: 'Brescia',        desc: 'Libreria su misura in noce canaletto con scala scorrevole su binario, mobile TV integrato e cassettiere.', img: 'https://images.unsplash.com/photo-1481277542470-605612bd2d61?auto=format&fit=crop&w=900&q=80' },
  { id: 5,  title: 'Bancone Bar in Massello',      cat: 'Ospitalità',   loc: 'Bergamo',        desc: 'Bancone bar in frassino massello con piano in acciaio satinato, inserti in ottone e retroilluminazione.', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80' },
  { id: 6,  title: 'Cucina Scandi-Minimalista',    cat: 'Residenziale', loc: 'Rovato (BS)',    desc: 'Cucina in rovere bianco sabbiato con maniglie integrate, piano in quarzo e penisola con sedute su misura.', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80' },
  { id: 7,  title: 'Ristorante Gourmet',           cat: 'Ospitalità',   loc: 'Franciacorta',   desc: 'Sala 60 coperti: tavoli in rovere massello, separé in legno intagliato, bancone cucina a vista.',       img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80' },
  { id: 8,  title: 'Bagno in Teak Spazzolato',     cat: 'Residenziale', loc: 'Palazzolo S/O',  desc: 'Mobile bagno sospeso in teak spazzolato, doppio lavabo a incasso e piano in pietra di Luserna.',        img: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80' },
  { id: 9,  title: 'Boutique Luxury',              cat: 'Commerciale',  loc: 'Milano',         desc: 'Arredi espositivi su misura in frassino laccato opaco, scaffalature retroilluminate e bancone reception.', img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80' },
  { id: 10, title: 'Camera Boutique Hotel',        cat: 'Ospitalità',   loc: 'Brescia',        desc: 'Camera executive con testata imbottita rivestita in tessuto, armadio a muro in noce e scrittoio su misura.', img: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80' },
  { id: 11, title: 'Showroom Arredamento',         cat: 'Commerciale',  loc: 'Rovato (BS)',    desc: 'Allestimento showroom 300 mq: pareti attrezzate, isola espositiva centrale e bancone reception su misura.', img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80' },
  { id: 12, title: 'Studio e Home Office',         cat: 'Residenziale', loc: 'Brescia',        desc: 'Home office con libreria a tutta parete, scrivania integrata su misura e porta scorrevole in vetro e noce.', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80' },
];

function Card({ item, onClick, delay, inView, featured }) {
  const { ref, onMouseMove, onMouseLeave, onMouseEnter } = useTilt(featured ? 3 : 5);
  return (
    <div
      className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${featured ? 'md:col-span-2 lg:col-span-2' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <button ref={ref} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave} onMouseEnter={onMouseEnter}
        onClick={() => onClick(item)}
        className="relative group overflow-hidden w-full text-left"
        style={{ willChange: 'transform' }}>
        <div className={`overflow-hidden ${featured ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
          <img src={item.img} alt={item.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        </div>
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 50%)' }} />
        <div className="absolute inset-0 bg-wood-950/50 md:bg-wood-950/0 group-hover:bg-wood-950/75 transition-all duration-500 flex flex-col items-start justify-end p-5 md:p-7">
          <div className="translate-y-0 opacity-100 md:translate-y-4 md:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
            <span className="section-label text-gold-400 mb-1 block">{item.cat} — {item.loc}</span>
            <h3 className={`font-serif text-white font-normal ${featured ? 'text-2xl' : 'text-lg'}`}>{item.title}</h3>
            <p className="text-white/60 text-xs font-light mt-1 leading-relaxed max-w-sm hidden md:block">{item.desc}</p>
          </div>
        </div>
      </button>
    </div>
  );
}

function Lightbox({ item, items, onClose, onPrev, onNext }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onPrev, onNext]);

  const currentIndex = items.findIndex((it) => it.id === item.id);
  const isFirst = currentIndex === 0;
  const isLast  = currentIndex === items.length - 1;

  return (
    <div className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center"
      onClick={onClose}>

      {/* Chiudi */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-white/15 hover:bg-white/30 text-white transition-all duration-200"
      >
        <HiX size={18} />
      </button>

      {/* Contatore */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-white/35 text-[11px] tracking-[0.35em] uppercase pointer-events-none">
        {currentIndex + 1} / {items.length}
      </div>

      {/* Freccia sinistra */}
      {!isFirst && (
        <button
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-gold-500 text-white transition-all duration-200"
        >
          <HiChevronLeft size={26} />
        </button>
      )}

      {/* Contenuto */}
      <div className="max-w-5xl w-full px-16 md:px-24" onClick={(e) => e.stopPropagation()}>
        <img src={item.img} alt={item.title} className="w-full max-h-[72vh] object-contain" />
        <div className="mt-5 flex flex-col md:flex-row md:items-start md:justify-between gap-3">
          <div>
            <h3 className="font-serif text-white text-2xl font-normal">{item.title}</h3>
            <p className="text-white/50 text-sm font-light mt-1">{item.loc}</p>
            <p className="text-white/35 text-sm font-light mt-2 max-w-md leading-relaxed">{item.desc}</p>
          </div>
          <span className="section-label text-gold-400 shrink-0 mt-1">{item.cat}</span>
        </div>
      </div>

      {/* Freccia destra */}
      {!isLast && (
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-gold-500 text-white transition-all duration-200"
      >
        <HiChevronRight size={26} />
      </button>
      )}
    </div>
  );
}

export default function Portfolio() {
  const [searchParams] = useSearchParams();
  const [active, setActive] = useState(() => {
    const f = searchParams.get('filter');
    return filters.includes(f) ? f : 'Tutti';
  });
  const [lightbox, setLightbox] = useState(null);
  const [titleRef, titleInView] = useInView();
  const [gridRef,  gridInView]  = useInView();

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const filtered = active === 'Tutti' ? items : items.filter((it) => it.cat === active);

  const open  = (item) => setLightbox(item);
  const close = () => setLightbox(null);
  const prev  = () => {
    const idx = filtered.findIndex((it) => it.id === lightbox.id);
    if (idx > 0) setLightbox(filtered[idx - 1]);
  };
  const next  = () => {
    const idx = filtered.findIndex((it) => it.id === lightbox.id);
    if (idx < filtered.length - 1) setLightbox(filtered[idx + 1]);
  };

  return (
    <>
      <PageHero />
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          {/* Header + filtri */}
          <div ref={titleRef} className={`mb-12 transition-all duration-700 ${titleInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
              <div>
                <p className="section-label">Oltre 1.000 progetti completati</p>
                <span className="gold-line" />
                <h2 className="section-title">I nostri lavori</h2>
              </div>
              <p className="text-wood-500 font-light text-sm max-w-xs leading-relaxed">
                Una selezione dei nostri progetti più significativi, tra residenziale, commerciale e ospitalità.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button key={f} onClick={() => setActive(f)}
                  className={`px-6 py-2.5 text-[11px] tracking-[0.2em] uppercase font-sans transition-all duration-300 ${
                    active === f ? 'bg-wood-900 text-white' : 'bg-white text-wood-500 border border-wood-200 hover:border-wood-600 hover:text-wood-900'
                  }`}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((item, i) => (
              <Card key={item.id} item={item} onClick={open}
                delay={i * 50} inView={gridInView} featured={i % 5 === 0} />
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="text-wood-500 font-light mb-6 text-sm">
              Hai un progetto simile in mente? Parliamone.
            </p>
            <Link to="/contatti" className="btn-gold">Richiedi un preventivo gratuito</Link>
          </div>
        </div>
      </section>

      {lightbox && (
        <Lightbox item={lightbox} items={filtered} onClose={close} onPrev={prev} onNext={next} />
      )}
    </>
  );
}
