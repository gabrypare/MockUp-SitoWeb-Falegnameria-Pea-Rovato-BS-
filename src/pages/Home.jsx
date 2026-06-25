import { useEffect, useState, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight, HiChevronDown } from 'react-icons/hi';
import { TbAward, TbHammer, TbRulerMeasure, TbShieldCheck } from 'react-icons/tb';
import { useInView } from '../hooks/useInView';
import { useTilt } from '../hooks/useTilt';

/* ─── Hero con 3D mouse-tracking ────────────────────────── */
function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMouse({ x: 0, y: 0 });
  }, []);

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Sfondo */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1588854337221-4cf9fa96059c?auto=format&fit=crop&w=1920&q=80)', transform: 'scale(1.04)' }}
      />
      {/* Gradiente sinistra→destra */}
      <div className="absolute inset-0 bg-gradient-to-r from-wood-950/95 via-wood-950/75 to-wood-950/25" />
      {/* Gradiente basso→alto */}
      <div className="absolute inset-0 bg-gradient-to-t from-wood-950/80 via-wood-950/30 to-transparent" />

      {/* Frame decorativo */}
      <div className="absolute inset-6 md:inset-10 border border-white/5 pointer-events-none hidden md:block" />
      <div className="absolute top-6 left-6 w-16 h-16 border-t border-l border-gold-500/30 pointer-events-none hidden md:block" />
      <div className="absolute bottom-6 right-6 w-16 h-16 border-b border-r border-gold-500/30 pointer-events-none hidden md:block" />

      {/* Contenuto */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-16 flex flex-col xl:flex-row items-center justify-between gap-16">

        {/* Testo */}
        <div className="text-center xl:text-left max-w-2xl xl:max-w-xl">
          <p className={`section-label text-gold-400 mb-5 transition-all duration-1000 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ textShadow: '0 1px 6px rgba(0,0,0,0.6)' }}>
            Artigianato d&rsquo;eccellenza &mdash; Rovato, Brescia &mdash; Dal 1975
          </p>
          <div className={`flex items-center gap-3 xl:justify-start justify-center mb-8 transition-all duration-1000 delay-400 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
            <div className="w-12 h-px bg-gold-500" />
            <div className="w-2 h-2 rounded-full bg-gold-500/60" />
          </div>
          <h1 className={`font-serif leading-[1.05] mb-7 transition-all duration-1000 delay-500 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ textShadow: '0 2px 16px rgba(0,0,0,0.5)' }}>
            <span className="block text-5xl md:text-6xl lg:text-7xl text-white font-normal">Dove il legno</span>
            <span className="block text-5xl md:text-6xl lg:text-7xl text-gold-400 italic font-normal">diventa arte.</span>
          </h1>
          <p className={`text-white text-base md:text-lg font-light max-w-lg mx-auto xl:mx-0 leading-relaxed mb-12 transition-all duration-1000 delay-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ textShadow: '0 1px 12px rgba(0,0,0,0.8)' }}>
            Da oltre cinquant&rsquo;anni progettiamo e realizziamo arredi su misura con la precisione
            e la passione dell&rsquo;artigianato italiano. Ogni pezzo è unico, come chi lo abita.
          </p>
          <div className={`flex flex-col sm:flex-row gap-4 justify-center xl:justify-start transition-all duration-1000 delay-900 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <Link to="/portfolio" className="btn-gold">Scopri i nostri lavori</Link>
            <Link to="/contatti" className="btn-outline-white">Preventivo gratuito</Link>
          </div>
        </div>

        {/* Scena 3D interattiva — solo desktop */}
        <div
          className={`hidden xl:block shrink-0 transition-all duration-1200 delay-700 ${loaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          style={{ perspective: '1400px', width: '340px', height: '420px' }}
        >
          <div
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateX(${mouse.y * -6}deg) rotateY(${mouse.x * 10}deg)`,
              transition: 'transform 0.2s ease-out',
              width: '100%',
              height: '100%',
              position: 'relative',
            }}
          >
            {/* Strato posteriore: bordo decorativo */}
            <div style={{ position: 'absolute', inset: '24px', transform: 'translateZ(-40px)' }}>
              <div className="w-full h-full border border-gold-500/10" />
            </div>

            {/* Strato intermedio: card principale */}
            <div style={{ position: 'absolute', inset: 0, transform: 'translateZ(0px)' }}>
              <div
                className="w-full h-full overflow-hidden shadow-luxury border border-gold-500/15"
                style={{ background: 'linear-gradient(145deg,#2C1A0A,#1A0E05)' }}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=85"
                    alt="Soggiorno su misura"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-wood-950/80 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 bg-gold-500 text-white text-[9px] tracking-[0.25em] uppercase px-2.5 py-1 font-sans font-light">
                    Residenziale
                  </div>
                </div>
                <div className="p-5 border-t border-gold-500/15">
                  <div className="w-5 h-px bg-gold-500 mb-2.5" />
                  <p className="font-serif text-white text-[15px] font-normal leading-snug">Soggiorno su misura</p>
                  <p className="text-white/35 text-[10px] tracking-[0.2em] uppercase mt-1 font-sans font-light">Rovere · Franciacorta · 2024</p>
                </div>
              </div>
            </div>

            {/* Strato anteriore: badge statistiche */}
            <div style={{ position: 'absolute', bottom: '-18px', right: '-18px', transform: 'translateZ(65px)' }}>
              <div
                className="w-[148px] shadow-luxury border border-gold-400/30"
                style={{ background: 'linear-gradient(135deg,#C4933F,#8B6318)' }}
              >
                <div className="p-5">
                  <p className="font-serif text-white text-4xl font-normal leading-none">50+</p>
                  <div className="w-6 h-px bg-white/40 my-3" />
                  <p className="text-white/75 text-[10px] tracking-[0.28em] uppercase font-sans font-light leading-tight">Anni di<br />Esperienza</p>
                </div>
              </div>
            </div>

            {/* Strato frontale: badge progetti */}
            <div style={{ position: 'absolute', top: '-14px', left: '-14px', transform: 'translateZ(45px)' }}>
              <div
                className="w-[188px] shadow-luxury-sm border border-white/10"
                style={{ background: 'rgba(44,26,10,0.88)', backdropFilter: 'blur(10px)' }}
              >
                <div className="p-4 flex items-center gap-3">
                  <div className="w-8 h-8 border border-gold-500/40 flex items-center justify-center shrink-0">
                    <TbAward size={15} className="text-gold-500" />
                  </div>
                  <div>
                    <p className="font-serif text-white text-[13px] font-normal">1000+ Progetti</p>
                    <p className="text-white/35 text-[9px] tracking-[0.2em] uppercase mt-0.5 font-light">Completati</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Linee di profondità (piani) */}
            <div style={{ position: 'absolute', inset: 0, transform: 'translateZ(25px)', pointerEvents: 'none' }}>
              <div className="absolute bottom-8 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/8 to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#intro"
        onClick={e => { e.preventDefault(); document.getElementById('intro')?.scrollIntoView({ behavior: 'smooth' }); }}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/35 hover:text-gold-400 transition-colors duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        style={{ transitionDelay: '1.3s' }}
      >
        <span className="text-[9px] tracking-[0.35em] uppercase font-sans">Scopri</span>
        <HiChevronDown size={18} className="animate-bounce" />
      </a>
    </section>
  );
}


/* ─── Sezione Materiali 3D ──────────────────────────────── */
const woodTypes = [
  {
    name: 'Rovere',
    latin: 'Quercus robur',
    hardness: '1360 Janka',
    origin: 'Europa centrale',
    use: 'Cucine, armadi, parquet',
    desc: 'Il re della tradizione italiana. Robusto, longevo, dalla venatura marcata e autentica.',
    c1: '#7A5830', c2: '#4A3018',
  },
  {
    name: 'Noce',
    latin: 'Juglans regia',
    hardness: '1010 Janka',
    origin: 'Asia / Europa',
    use: 'Sale da pranzo, librerie',
    desc: 'Eleganza scura e raffinata. Il preferito per ambienti di lusso e stile contemporaneo.',
    c1: '#5C3220', c2: '#321508',
  },
  {
    name: 'Frassino',
    latin: 'Fraxinus excelsior',
    hardness: '1320 Janka',
    origin: 'Europa',
    use: 'Camere da letto, uffici',
    desc: 'Chiaro, moderno, con venatura uniforme e pulita. Perfetto per il contemporaneo.',
    c1: '#B89868', c2: '#8B7040',
  },
  {
    name: 'Ciliegio',
    latin: 'Prunus avium',
    hardness: '995 Janka',
    origin: 'Europa / Asia',
    use: 'Soggiorni, librerie',
    desc: 'Caldo e avvolgente. Acquisisce carattere e profondità cromatica con il tempo.',
    c1: '#8B4030', c2: '#5C2010',
  },
  {
    name: 'Teak',
    latin: 'Tectona grandis',
    hardness: '1155 Janka',
    origin: 'Sud-est asiatico',
    use: 'Bagni, outdoor, cucine',
    desc: 'Impermeabile per natura, ricco di oli essenziali. Il segreto degli spazi resistenti.',
    c1: '#8B6B3A', c2: '#5C4520',
  },
];

function WoodPanel({ wood, isActive, inView, delay, onClick }) {
  return (
    <div
      onClick={onClick}
      className="relative overflow-hidden cursor-pointer group"
      style={{
        flex: isActive ? 3.5 : 1,
        minWidth: '52px',
        height: '460px',
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(20px)',
        transition: [
          'flex 0.7s cubic-bezier(0.4,0,0.2,1)',
          `opacity 0.7s ease ${delay}ms`,
          `transform 0.7s ease ${delay}ms`,
        ].join(', '),
      }}
    >
      {/* Texture legno */}
      <div className="absolute inset-0" style={{ background: `linear-gradient(170deg, ${wood.c1} 0%, ${wood.c2} 100%)` }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `repeating-linear-gradient(
            8deg, transparent, transparent 18px,
            rgba(255,255,255,0.025) 18px, rgba(255,255,255,0.025) 19px
          ), repeating-linear-gradient(
            -3deg, transparent, transparent 36px,
            rgba(0,0,0,0.05) 36px, rgba(0,0,0,0.05) 37px
          )`,
        }} />
        {/* Griglia tecnica */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
          opacity: isActive ? 0.7 : 0,
          transition: 'opacity 0.5s ease',
        }} />
      </div>

      {/* Corner bracket top-left */}
      <div className="absolute top-5 left-5 transition-all duration-400"
        style={{ opacity: isActive ? 1 : 0 }}>
        <div className="w-6 h-6 border-t-2 border-l-2 border-gold-400/80" />
      </div>
      {/* Corner bracket bottom-right */}
      <div className="absolute bottom-5 right-5 transition-all duration-400"
        style={{ opacity: isActive ? 1 : 0 }}>
        <div className="w-6 h-6 border-b-2 border-r-2 border-gold-400/80" />
      </div>

      {/* Scanline animata */}
      {isActive && <div className="scanline" />}

      {/* Nome — sempre visibile */}
      <div className="absolute bottom-0 left-0 right-0 p-5"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75), transparent)' }}>
        <p className="font-serif text-white text-xl leading-none"
          style={{ writingMode: isActive ? 'horizontal-tb' : 'vertical-rl', transition: 'all 0.4s ease' }}>
          {wood.name}
        </p>
        {isActive && <p className="text-white/75 text-xs italic mt-1 font-light">{wood.latin}</p>}
      </div>

      {/* Pannello dati — slide-in da destra sull'active */}
      <div
        className="absolute top-0 bottom-0 right-0 flex flex-col justify-center p-7 lg:p-9"
        style={{
          width: '58%',
          background: 'linear-gradient(to right, transparent 0%, rgba(12,5,1,0.93) 25%)',
          opacity: isActive ? 1 : 0,
          transform: isActive ? 'translateX(0)' : 'translateX(30px)',
          transition: 'opacity 0.4s ease 0.25s, transform 0.4s ease 0.25s',
          pointerEvents: isActive ? 'auto' : 'none',
        }}
      >
        <p className="font-serif text-gold-400 text-2xl lg:text-3xl mb-1 leading-tight">{wood.name}</p>
        <p className="text-white/65 text-xs italic mb-4 font-light">{wood.latin}</p>
        <div className="w-8 h-px bg-gold-500/80 mb-5" />
        <p className="text-white/90 text-sm font-light leading-relaxed mb-6">{wood.desc}</p>
        <div className="space-y-3 border-t border-white/20 pt-4">
          {[
            { label: 'Durezza', val: wood.hardness, mono: true },
            { label: 'Origine', val: wood.origin,   mono: false },
            { label: 'Usi tipici', val: wood.use,   mono: false },
          ].map(({ label, val, mono }) => (
            <div key={label}>
              <p className="text-white/60 text-[9px] tracking-[0.25em] uppercase mb-0.5">{label}</p>
              <p className={`text-sm font-light ${mono ? 'text-gold-400 font-mono' : 'text-white/90'}`}>{val}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Pannello legno mobile (stessa estetica del desktop) ──── */
function WoodPanelMobile({ wood, isActive, onClick, delay, inView }) {
  return (
    <div
      onClick={onClick}
      className="relative overflow-hidden cursor-pointer"
      style={{
        height: isActive ? '310px' : '68px',
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(20px)',
        transition: [
          'height 0.65s cubic-bezier(0.4,0,0.2,1)',
          `opacity 0.6s ease ${delay}ms`,
          `transform 0.6s ease ${delay}ms`,
        ].join(', '),
      }}
    >
      {/* Texture legno identica al desktop */}
      <div className="absolute inset-0" style={{ background: `linear-gradient(170deg, ${wood.c1} 0%, ${wood.c2} 100%)` }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `repeating-linear-gradient(8deg,transparent,transparent 18px,rgba(255,255,255,0.025) 18px,rgba(255,255,255,0.025) 19px),repeating-linear-gradient(-3deg,transparent,transparent 36px,rgba(0,0,0,0.05) 36px,rgba(0,0,0,0.05) 37px)`,
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)`,
          backgroundSize: '48px 48px',
          opacity: isActive ? 0.7 : 0,
          transition: 'opacity 0.5s ease',
        }} />
      </div>

      {/* Scanline animata quando attivo */}
      {isActive && <div className="scanline" />}

      {/* Bracket angoli quando attivo */}
      <div className="absolute top-4 left-4 transition-all duration-400" style={{ opacity: isActive ? 1 : 0 }}>
        <div className="w-5 h-5 border-t-2 border-l-2 border-gold-400/80" />
      </div>
      <div className="absolute top-4 right-4 transition-all duration-400" style={{ opacity: isActive ? 1 : 0 }}>
        <div className="w-5 h-5 border-t-2 border-r-2 border-gold-400/80" />
      </div>

      {/* Header sempre visibile */}
      <div className="absolute top-0 left-0 right-0 h-[68px] flex items-center px-5 gap-4">
        <p className="font-serif text-white text-xl leading-none flex-1">{wood.name}</p>
        <p className="text-white/55 text-xs italic hidden" style={{ display: isActive ? 'block' : 'none' }}>{wood.latin}</p>
        <HiChevronDown
          size={18}
          className="text-white/60 shrink-0"
          style={{ transform: isActive ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.4s ease' }}
        />
      </div>

      {/* Pannello dati — slide-in da sotto */}
      <div
        className="absolute bottom-0 left-0 right-0 p-5"
        style={{
          background: 'linear-gradient(to top,rgba(12,5,1,0.96) 55%,transparent)',
          opacity: isActive ? 1 : 0,
          transform: isActive ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.4s ease 0.25s,transform 0.4s ease 0.25s',
        }}
      >
        <p className="font-serif text-gold-400 text-lg mb-0.5">{wood.name}</p>
        <p className="text-white/55 text-xs italic mb-3 font-light">{wood.latin}</p>
        <div className="w-6 h-px bg-gold-500/80 mb-3" />
        <p className="text-white/85 text-sm font-light leading-relaxed mb-4">{wood.desc}</p>
        <div className="grid grid-cols-3 gap-3 border-t border-white/20 pt-3">
          {[
            { label: 'Durezza', val: wood.hardness, mono: true },
            { label: 'Origine', val: wood.origin },
            { label: 'Usi', val: wood.use },
          ].map(({ label, val, mono }) => (
            <div key={label}>
              <p className="text-white/50 text-[8px] tracking-[0.2em] uppercase mb-0.5">{label}</p>
              <p className={`text-xs font-light leading-snug ${mono ? 'text-gold-400 font-mono' : 'text-white/85'}`}>{val}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WoodMaterials() {
  const [active, setActive] = useState(0);
  const [ref, inView] = useInView();
  const [sceneRef, inViewScene] = useInView();
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e) => {
    if (!sceneRef.current) return;
    const rect = sceneRef.current.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    });
  }, [sceneRef]);

  return (
    <section className="bg-cream pt-20 lg:pt-28 pb-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        <div ref={ref} className={`flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div>
            <p className="section-label">I nostri materiali</p>
            <span className="gold-line" />
            <h2 className="section-title">Il legno <em className="italic">che scegliamo</em></h2>
          </div>
          <p className="text-wood-700 font-light text-base max-w-xs leading-relaxed">
            Cinque essenze selezionate. Tocca un pannello per le proprietà tecniche.
          </p>
        </div>

        {/* Layout mobile: pannelli verticali stile desktop */}
        <div className="md:hidden space-y-1">
          {woodTypes.map((w, i) => (
            <WoodPanelMobile
              key={w.name}
              wood={w}
              isActive={active === i}
              onClick={() => setActive(active === i ? -1 : i)}
              delay={i * 80}
              inView={inView}
            />
          ))}
        </div>

        {/* Layout desktop: accordion 3D orizzontale */}
        <div className="hidden md:block">
          <div
            ref={sceneRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setMouse({ x: 0, y: 0 })}
            style={{ perspective: '1400px' }}
          >
            <div
              className="flex gap-2"
              style={{
                transform: `rotateX(${mouse.y * -2}deg) rotateY(${mouse.x * 3}deg)`,
                transition: 'transform 0.3s ease-out',
                transformStyle: 'preserve-3d',
              }}
            >
              {woodTypes.map((w, i) => (
                <WoodPanel
                  key={w.name}
                  wood={w}
                  isActive={active === i}
                  inView={inViewScene}
                  delay={i * 80}
                  onClick={() => setActive(active === i ? 0 : i)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-wood-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-wood-400 text-xs font-light tracking-wide max-w-md">
            Selezioniamo ogni essenza da fornitori certificati FSC. Il rispetto del bosco è parte del nostro processo.
          </p>
          <Link to="/servizi" className="flex items-center gap-2 text-gold-500 hover:text-gold-600 text-[10px] tracking-[0.25em] uppercase transition-colors duration-300 group shrink-0">
            <span>Scopri come lavoriamo</span>
            <HiArrowRight size={11} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Categorie ─────────────────────────────────────────── */
const categories = [
  {
    label: 'Residenziale',
    sub: 'La casa dei tuoi sogni',
    desc: "Cucine, armadi su misura, bagni, librerie e soggiorni. Trasformiamo ogni ambiente domestico in uno spazio unico e personale.",
    img: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=900&q=80',
    num: '01',
  },
  {
    label: 'Commerciale',
    sub: 'Spazi che comunicano',
    desc: "Negozi, boutique, showroom e uffici. Arredi che valorizzano il brand e creano un'esperienza memorabile per i clienti.",
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80',
    num: '02',
  },
  {
    label: 'Ospitalità',
    sub: 'Accoglienza di lusso',
    desc: 'Hotel, ristoranti e bar. Ambienti raffinati che trasmettono calore, qualità e uno stile inconfondibile.',
    img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
    num: '03',
  },
];

function CategoryCard({ cat, delay }) {
  const { ref, onMouseMove, onMouseLeave, onMouseEnter } = useTilt(4);
  const [sectionRef, inView] = useInView();

  return (
    <div ref={sectionRef}
      className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${delay}ms` }}>
      <Link
        to={`/portfolio?filter=${cat.label}`}
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        onMouseEnter={onMouseEnter}
        className="relative overflow-hidden cursor-pointer group h-[500px] md:h-[580px] block"
        style={{ willChange: 'transform', transformStyle: 'preserve-3d' }}
      >
        {/* Immagine */}
        <img src={cat.img} alt={cat.label}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
          style={{ transform: 'scale(1.04)' }} />

        {/* Gradiente sempre presente, forte in basso */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to top, rgba(26,14,5,1) 0%, rgba(26,14,5,0.75) 35%, rgba(26,14,5,0.25) 65%, rgba(26,14,5,0.05) 100%)',
        }} />

        {/* Hover: overlay aggiuntivo che oscura leggermente il centro */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: 'rgba(26,14,5,0.18)' }} />

        {/* Bordo oro al hover */}
        <div className="absolute inset-0 border border-transparent group-hover:border-gold-500/40 transition-all duration-500 pointer-events-none" />

        {/* Numero angolo */}
        <div className="absolute top-6 right-6">
          <span className="font-serif text-white/15 text-5xl font-normal group-hover:text-gold-500/30 transition-colors duration-500"
            style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
            {cat.num}
          </span>
        </div>

        {/* Testo sempre visibile */}
        <div className="absolute inset-0 p-8 flex flex-col justify-end">
          <span className="section-label text-gold-400 mb-2 block"
            style={{ textShadow: '0 1px 6px rgba(0,0,0,0.8)' }}>
            {cat.sub}
          </span>
          <h3 className="font-serif text-white text-3xl md:text-4xl font-normal mb-3"
            style={{ textShadow: '0 2px 12px rgba(0,0,0,0.7)' }}>
            {cat.label}
          </h3>
          <div className="w-8 h-px bg-gold-500/60 mb-4 group-hover:w-16 group-hover:bg-gold-500 transition-all duration-500" />

          {/* Descrizione: visibile solo su hover con animazione */}
          <p className="text-white/85 text-sm font-light leading-relaxed mb-5 max-w-xs
            opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500"
            style={{ textShadow: '0 1px 6px rgba(0,0,0,0.6)' }}>
            {cat.desc}
          </p>

          <div className="flex items-center gap-2 text-gold-300 text-[10px] tracking-[0.25em] uppercase font-sans w-fit
            opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-75">
            <span>Scopri i progetti</span>
            <HiArrowRight size={12} />
          </div>
        </div>
      </Link>
    </div>
  );
}

function Categories() {
  const [titleRef, titleInView] = useInView();
  return (
    <section className="bg-cream pt-14 lg:pt-20 pb-24 lg:pb-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div ref={titleRef} className={`flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-8 transition-all duration-700 ${titleInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div>
            <p className="section-label">I nostri settori</p>
            <span className="gold-line" />
            <h2 className="section-title max-w-sm">Cosa<br />realizziamo</h2>
          </div>
          <p className="text-wood-700 font-light text-base max-w-xs leading-relaxed">
            Tre aree di intervento, un&rsquo;unica filosofia: artigianato su misura con materiali di prima scelta.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-3 lg:gap-4">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.label} cat={cat} delay={i * 130} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Portfolio Preview ──────────────────────────────────── */
const featured = [
  { title: 'Cucina Contemporanea', cat: 'Residenziale', loc: 'Brescia',       img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80' },
  { title: 'Suite Alberghiera',    cat: 'Ospitalità',   loc: 'Lago di Garda', img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=700&q=80' },
  { title: 'Arredamento Boutique', cat: 'Commerciale',  loc: 'Milano',        img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=80' },
  { title: 'Soggiorno su Misura',  cat: 'Residenziale', loc: 'Rovato (BS)',   img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80' },
];

function PortfolioPreview() {
  const [titleRef, titleInView] = useInView();
  const [gridRef,  gridInView]  = useInView();
  return (
    <section className="bg-wood-950 py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div ref={titleRef} className={`flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6 transition-all duration-700 ${titleInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div>
            <p className="section-label">Le nostre realizzazioni</p>
            <span className="block w-10 h-px bg-gold-500 my-5" />
            <h2 className="section-title-light">Ultimi lavori</h2>
          </div>
          <Link to="/portfolio" className="btn-outline-white shrink-0">Vedi tutto il portfolio</Link>
        </div>
        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {/* Featured — cucina, sempre visibile */}
          <Link to="/portfolio"
            className={`relative group overflow-hidden block md:col-span-2 lg:col-span-1 lg:row-span-2 transition-all duration-700 ${gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden min-h-[260px]">
              <img src={featured[0].img} alt={featured[0].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #1A0E05 0%, rgba(26,14,5,0.75) 40%, transparent 70%)' }} />
            <div className="absolute inset-0 flex flex-col justify-end p-7 md:p-8">
              <span className="section-label text-gold-400 mb-2 block" style={{ textShadow: '0 1px 6px rgba(0,0,0,0.6)' }}>{featured[0].cat} — {featured[0].loc}</span>
              <h3 className="font-serif text-white text-2xl md:text-3xl font-normal leading-tight" style={{ textShadow: '0 2px 12px rgba(0,0,0,0.7)' }}>{featured[0].title}</h3>
              <div className="w-8 h-px bg-gold-500 mt-4 group-hover:w-16 transition-all duration-500" />
            </div>
            <div className="absolute inset-0 border border-transparent group-hover:border-gold-500/25 transition-all duration-500" />
          </Link>

          {/* Items secondari — titolo sempre visibile */}
          {featured.slice(1).map((item, i) => (
            <Link to="/portfolio" key={item.title}
              className={`relative group overflow-hidden block transition-all duration-700 ${gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${(i + 1) * 100}ms` }}>
              <div className="aspect-[4/3] overflow-hidden">
                <img src={item.img} alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #1A0E05 0%, rgba(26,14,5,0.65) 38%, transparent 65%)' }} />
              <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6">
                <span className="section-label text-gold-400 mb-1.5 block" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>{item.cat} — {item.loc}</span>
                <h3 className="font-serif text-white text-lg font-normal" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>{item.title}</h3>
                <div className="w-6 h-px bg-gold-500/60 mt-3 group-hover:w-12 group-hover:bg-gold-500 transition-all duration-500" />
              </div>
              <div className="absolute inset-0 border border-transparent group-hover:border-gold-500/20 transition-all duration-500" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Chi siamo (artigianale — conservato) ───────────────── */
function AboutStrip() {
  const [leftRef, leftInView]   = useInView();
  const [rightRef, rightInView] = useInView();
  return (
    <section className="bg-cream pt-24 lg:pt-28 pb-10 lg:pb-14">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
        <div ref={leftRef} className={`relative transition-all duration-1000 ${leftInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80"
              alt="Artigiano al lavoro" className="w-full h-[460px] object-cover" />
            <div className="absolute -bottom-6 -right-6 w-3/5 h-3/5 border border-gold-500/25 -z-10 hidden lg:block" />
            <div className="absolute -top-5 -left-5 w-1/3 h-1/3 border border-gold-500/15 -z-10 hidden lg:block" />
            <div className="absolute -top-4 -left-4 bg-wood-950 text-white p-5 shadow-2xl">
              <p className="font-serif text-3xl text-gold-400 leading-none">1975</p>
              <p className="text-[9px] tracking-[0.3em] uppercase text-white/50 mt-1.5">Dal</p>
            </div>
          </div>
        </div>
        <div ref={rightRef} className={`transition-all duration-1000 delay-200 ${rightInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
          <p className="section-label">La nostra storia</p>
          <span className="gold-line" />
          <h2 className="section-title mb-8">Artigiani del legno,<br /><em className="italic">da oltre mezzo secolo</em></h2>
          <p className="text-wood-600 font-light leading-relaxed mb-4">
            Nata a metà degli anni &rsquo;70 in un piccolo laboratorio di Rovato, Pea Wood Design si è
            evoluta fino a diventare un riferimento per chi cerca arredi su misura di qualità superiore.
          </p>
          <p className="text-wood-600 font-light leading-relaxed mb-4">
            Lavoriamo massello, multistrato e nobilitato con macchinari di ultima generazione, senza mai
            perdere di vista il valore del gesto artigianale: la cura del dettaglio, l&rsquo;occhio esperto,
            la conoscenza profonda del legno.
          </p>
          <p className="text-wood-600 font-light leading-relaxed mb-10">
            Ogni progetto nasce da un ascolto: capiamo le esigenze, studiamo lo spazio, proponiamo soluzioni.
            Il risultato è sempre un arredo unico, pensato e costruito apposta per te.
          </p>
          <Link to="/chi-siamo" className="btn-outline-dark">Scopri la nostra storia</Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Valori (artigianale — conservato) ─────────────────── */
const values = [
  { icon: TbHammer,       title: 'Artigianalità', desc: 'Ogni mobile nasce dalle mani di maestri con decenni di esperienza sul legno.' },
  { icon: TbRulerMeasure, title: 'Su misura',      desc: 'Nessun elemento standard. Tutto progettato attorno a te, al tuo spazio, al tuo gusto.' },
  { icon: TbAward,        title: 'Qualità',        desc: 'Materiali selezionati, finiture impeccabili, tecnologia avanzata al servizio del dettaglio.' },
  { icon: TbShieldCheck,  title: 'Affidabilità',   desc: "Rispettiamo tempi e preventivi. Dalla consulenza all'installazione, senza sorprese." },
];

const cardStyles = [
  { bg: 'linear-gradient(145deg,#F7F2EA 0%,#EDE3CE 100%)', accent: '#7A5830' },
  { bg: 'linear-gradient(145deg,#EDE3CE 0%,#E0D4BC 100%)', accent: '#5C3220' },
  { bg: 'linear-gradient(145deg,#E8DDD0 0%,#F0EAE0 100%)', accent: '#8B6318' },
  { bg: 'linear-gradient(145deg,#F0EAE0 0%,#E8DDD0 100%)', accent: '#4A3018' },
];

function Values() {
  const [headerRef, headerInView] = useInView();
  const [gridRef, gridInView] = useInView();
  return (
    <section className="bg-cream pt-10 lg:pt-14 pb-24 lg:pb-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        <div ref={headerRef} className={`flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6 transition-all duration-700 ${headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div>
            <p className="section-label">I nostri valori</p>
            <span className="gold-line" />
            <h2 className="section-title">Quello in cui<br /><em className="italic">crediamo davvero</em></h2>
          </div>
          <p className="text-wood-700 font-light text-base max-w-xs leading-relaxed">
            Non solo falegnameria. Una filosofia costruita in cinquant&rsquo;anni di esperienza.
          </p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 gap-4 lg:gap-5">
          {values.map((v, i) => (
            <div
              key={v.title}
              className={`group relative p-9 lg:p-12 cursor-default overflow-hidden
                transition-all duration-700 hover:-translate-y-2
                ${gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{
                transitionDelay: `${i * 80}ms`,
                background: cardStyles[i].bg,
                border: '1px solid rgba(196,147,63,0.15)',
                boxShadow: '0 4px 20px rgba(120,80,30,0.06)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = '0 20px 50px rgba(120,80,30,0.14), 0 0 0 1px rgba(196,147,63,0.3)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(120,80,30,0.06)';
              }}
            >
              {/* Pattern geometrico angolo */}
              <div className="absolute top-0 right-0 w-28 h-28 pointer-events-none" style={{
                backgroundImage: `repeating-linear-gradient(
                  -45deg, transparent, transparent 5px,
                  rgba(196,147,63,0.07) 5px, rgba(196,147,63,0.07) 6px
                )`,
              }} />

              {/* Top row: numero + icona */}
              <div className="flex items-start justify-between mb-10">
                <span className="font-serif text-6xl leading-none select-none"
                  style={{ color: cardStyles[i].accent, opacity: 0.18 }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="w-14 h-14 border border-gold-500/40 flex items-center justify-center shrink-0
                  group-hover:bg-gold-500 group-hover:border-gold-500 transition-all duration-500">
                  <v.icon size={24} className="text-gold-500 group-hover:text-white transition-colors duration-500" />
                </div>
              </div>

              {/* Titolo */}
              <h3 className="font-serif text-wood-900 text-3xl lg:text-4xl font-normal mb-4 leading-tight">{v.title}</h3>

              {/* Linea oro */}
              <div className="w-10 h-px bg-gold-500/50 mb-5 group-hover:w-20 group-hover:bg-gold-500 transition-all duration-500" />

              {/* Descrizione */}
              <p className="text-wood-700 text-base font-light leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA ────────────────────────────────────────────────── */
function CTA() {
  const [ref, inView] = useInView();
  return (
    <section
      className="relative py-32 text-center overflow-hidden md:bg-fixed"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1473621038790-b778b4750efe?auto=format&fit=crop&w=1920&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-wood-950/90" />
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-gold-500/40" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-t from-transparent to-gold-500/40" />
      <div ref={ref} className={`relative z-10 max-w-3xl mx-auto px-6 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <p className="section-label text-gold-400 mb-4">Iniziamo a costruire qualcosa insieme</p>
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="w-12 h-px bg-gold-500/40" />
          <div className="w-1.5 h-1.5 rounded-full bg-gold-500" />
          <div className="w-12 h-px bg-gold-500/40" />
        </div>
        <h2 className="font-serif text-3xl md:text-5xl text-white font-normal leading-tight mb-5">
          Hai un progetto in mente?<br />
          <em className="italic text-gold-300">Raccontacelo.</em>
        </h2>
        <p className="text-white/45 font-light leading-relaxed mb-12 max-w-xl mx-auto text-base">
          Offriamo un sopralluogo e un preventivo completamente gratuiti. Nessun impegno,
          solo la nostra competenza al tuo servizio.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contatti" className="btn-gold">Richiedi un preventivo</Link>
          <a href="tel:+393398947014" className="btn-outline-white">Chiamaci ora</a>
        </div>
      </div>
    </section>
  );
}

/* ─── Pagina ─────────────────────────────────────────────── */
export default function Home() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <Hero />
      <WoodMaterials />
      <Categories />
      <PortfolioPreview />
      <AboutStrip />
      <Values />
      <CTA />
    </>
  );
}
