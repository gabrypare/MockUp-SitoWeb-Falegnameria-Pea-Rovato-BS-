import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useInView';
import {
  TbRuler2, TbHammer, TbPaint, TbRulerMeasure, TbTools, TbFileText, TbCheck,
  TbPhone, TbClipboardList, TbStar,
} from 'react-icons/tb';

function PageHero() {
  return (
    <section className="relative h-[62vh] min-h-[480px] flex items-end pb-20 pt-36">
      <div className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1588854337221-4cf9fa96059c?auto=format&fit=crop&w=1920&q=80)' }} />
      <div className="absolute inset-0 bg-gradient-to-t from-wood-950 via-wood-950/60 to-wood-950/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-wood-950/40 to-transparent" />
      <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-gold-500/30 pointer-events-none hidden md:block" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-gold-500/30 pointer-events-none hidden md:block" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        <p className="section-label text-gold-400 mb-4">Cosa offriamo</p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-normal leading-tight">I Nostri Servizi</h1>
        <div className="flex items-center gap-3 mt-6">
          <div className="w-14 h-px bg-gold-500" />
          <div className="w-2 h-2 rounded-full bg-gold-500/50" />
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    icon: TbRuler2,
    title: 'Progettazione e Design',
    short: 'Disegni tecnici, render 3D e computi metrici',
    desc: 'Ogni arredo inizia su carta — o meglio, sullo schermo. Il nostro team progetta ogni elemento con disegni tecnici precisi, render grafici fotorealistici e computi metrici dettagliati. Potrai vedere il risultato finale ancora prima che il primo pezzo di legno venga tagliato.',
    included: ['Sopralluogo e rilievi gratuiti', 'Disegni tecnici in 2D e 3D', 'Render fotorealistici degli ambienti', 'Preventivo dettagliato senza impegno'],
    img: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=1200&q=80',
  },
  {
    icon: TbHammer,
    title: 'Lavorazione del Legno',
    short: "Massello, multistrato e nobilitato lavorati a regola d'arte",
    desc: "Il cuore della falegnameria. Utilizziamo macchinari CNC di ultima generazione per taglio e fresatura di precisione, affiancati dalla mano esperta dei nostri artigiani per le lavorazioni più delicate. Massello, multistrato, nobilitato: conosciamo ogni materiale in profondità.",
    included: ['Taglio CNC ad alta precisione', 'Lavorazione manuale artigianale', 'Assemblaggio strutture portanti', 'Controllo qualità in ogni fase'],
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
  },
  {
    icon: TbPaint,
    title: 'Verniciatura e Finitura',
    short: "Lacche, oli, vernici all'acqua e finiture naturali",
    desc: "La finitura è ciò che trasforma un mobile ben costruito in un'opera d'artigianato. Operiamo con verniciatura a cabina per finiture uniformi e durature, utilizzando vernici all'acqua a basso impatto ambientale, oli naturali per legni pregiati, lacche opache e lucide.",
    included: ["Verniciatura a cabina professionale", "Vernici all'acqua ecologiche", 'Oli e cere per legno naturale', 'Lacche opache, satinate e lucide'],
    img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
  },
  {
    icon: TbRulerMeasure,
    title: 'Rilievi e Sopralluoghi',
    short: 'Misurazione precisa degli spazi prima di ogni progetto',
    desc: 'Prima di iniziare qualsiasi progetto, visitiamo lo spazio di persona. Effettuiamo rilievi millimetrici con strumentazione laser, studiamo le caratteristiche strutturali, valutiamo le condizioni di luce e identifichiamo eventuali criticità. Un passo fondamentale per garantire un risultato perfetto.',
    included: ['Sopralluogo gratuito', 'Rilievo laser ad alta precisione', 'Analisi strutturale degli spazi', 'Documentazione fotografica completa'],
    img: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
  },
  {
    icon: TbTools,
    title: 'Assemblaggio e Installazione',
    short: 'Posa professionale direttamente nel tuo spazio',
    desc: "Il momento più atteso: l'installazione. Il nostro team di installatori specializzati cura ogni dettaglio della posa, dalla protezione dei pavimenti alla sistemazione finale di ogni elemento. Lavoriamo con ordine e rispetto degli spazi, lasciando tutto pulito al termine.",
    included: ['Trasporto e logistica inclusi', 'Installazione professionale', 'Protezione di pavimenti e superfici', 'Smaltimento imballaggi incluso'],
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80',
  },
  {
    icon: TbFileText,
    title: 'Consulenza e Preventivi',
    short: 'Consulenza gratuita, preventivi chiari e trasparenti',
    desc: 'Tutto inizia da una conversazione. Ascoltiamo le tue esigenze, le tue preferenze estetiche e il tuo budget. Da lì, costruiamo insieme il progetto ideale. I nostri preventivi sono dettagliati, trasparenti e senza costi nascosti. Nessuna sorpresa alla consegna.',
    included: ['Prima consulenza gratuita', 'Preventivo dettagliato entro 5 giorni', 'Nessun costo nascosto', 'Assistenza post-vendita'],
    img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
  },
];

function ServiceRow({ s, i }) {
  const [ref, inView] = useInView();
  const isEven = i % 2 === 0;
  const num = String(i + 1).padStart(2, '0');

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: '100ms' }}
    >
      <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>

        {/* Immagine */}
        <div className="relative lg:w-[52%] h-80 lg:h-[560px] overflow-hidden shrink-0">
          <img
            src={s.img}
            alt={s.title}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          />
          {/* Sfumatura verso contenuto */}
          <div className={`absolute inset-0 ${isEven
            ? 'bg-gradient-to-r from-transparent to-cream/70'
            : 'bg-gradient-to-l from-transparent to-cream/70'
          }`} />
          {/* Numero grande in filigrana */}
          <span
            className="absolute bottom-4 right-6 font-serif leading-none select-none pointer-events-none"
            style={{ fontSize: '160px', color: 'rgba(255,255,255,0.06)' }}
          >
            {num}
          </span>
          {/* Badge icona */}
          <div className="absolute top-7 left-7 w-16 h-16 bg-wood-950/85 border border-gold-500/50 backdrop-blur-sm flex items-center justify-center">
            <s.icon size={28} className="text-gold-400" />
          </div>
        </div>

        {/* Contenuto */}
        <div className="flex-1 flex items-center bg-white lg:bg-cream border-t border-wood-100 lg:border-t-0">
          <div className={`w-full p-8 md:p-14 lg:p-16 xl:p-20 ${isEven ? 'xl:pl-14' : 'xl:pr-14'}`}>

            {/* Numero di servizio */}
            <div className="flex items-center gap-4 mb-7">
              <span className="font-serif text-6xl md:text-7xl text-gold-500/60 leading-none font-normal">{num}</span>
              <div className="flex flex-col gap-1.5">
                <div className="w-10 h-px bg-gold-500" />
                <p className="text-wood-700 text-sm tracking-wide uppercase font-normal">{s.short}</p>
              </div>
            </div>

            {/* Titolo */}
            <h3 className="font-serif text-wood-950 text-3xl md:text-4xl lg:text-5xl font-normal mb-6 leading-tight">{s.title}</h3>

            {/* Descrizione */}
            <p className="text-wood-800 font-light leading-relaxed text-sm md:text-base lg:text-lg mb-10 max-w-lg">{s.desc}</p>

            {/* Feature list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {s.included.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <TbCheck size={17} className="text-gold-500 shrink-0 mt-0.5" />
                  <span className="text-wood-900 text-sm leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Separatore */}
      {i < services.length - 1 && <div className="h-px bg-wood-200" />}
    </div>
  );
}

/* ─── Processo integrato ─────────────────────────────────── */
const steps = [
  { n: '01', title: 'Contatto',      desc: 'Primo incontro gratuito — in studio o da te.',               icon: TbPhone },
  { n: '02', title: 'Sopralluogo',   desc: 'Rilievo laser preciso e analisi dello spazio.',               icon: TbRulerMeasure },
  { n: '03', title: 'Progetto',      desc: 'Disegni tecnici, render 3D e preventivo in 5 giorni.',        icon: TbClipboardList },
  { n: '04', title: 'Produzione',    desc: 'Lavorazione CNC e artigianale nel nostro laboratorio.',       icon: TbHammer },
  { n: '05', title: 'Installazione', desc: 'Posa professionale, spazio protetto e lasciato pulito.',      icon: TbTools },
  { n: '06', title: 'Consegna',      desc: 'Collaudo finale e assistenza post-vendita inclusa.',          icon: TbStar },
];

function ProcessStep({ s, i, active, setActive }) {
  const [ref, inView] = useInView();
  const isActive = active === i;

  return (
    <div
      ref={ref}
      className={`flex flex-col cursor-default transition-all duration-700
        ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${i * 80}ms` }}
      onMouseEnter={() => setActive(i)}
      onMouseLeave={() => setActive(null)}
    >
      {/* Zona numero + dot (desktop) */}
      <div className="hidden lg:flex flex-col items-center mb-0">
        <span
          className="font-serif text-5xl xl:text-6xl leading-none font-normal select-none transition-all duration-500"
          style={{
            color: isActive ? '#C4933F' : 'rgba(196,147,63,0.45)',
            textShadow: isActive ? '0 0 40px rgba(196,147,63,0.25)' : 'none',
          }}
        >
          {s.n}
        </span>
        {/* Dot sulla linea */}
        <div className={`mt-3 w-[14px] h-[14px] rounded-full border-2 transition-all duration-500 z-10
          ${isActive
            ? 'bg-gold-500 border-gold-500 shadow-[0_0_16px_rgba(196,147,63,0.6)]'
            : 'bg-cream border-gold-500/35'}`}
        />
      </div>

      {/* Card contenuto */}
      <div className={`mt-7 flex flex-col p-6 xl:p-7 transition-all duration-500
        ${isActive
          ? 'bg-white shadow-[0_12px_40px_rgba(120,80,30,0.1)] -translate-y-1'
          : 'bg-transparent'}`}
        style={{ border: isActive ? '1px solid rgba(196,147,63,0.2)' : '1px solid transparent' }}
      >
        {/* Numero (mobile) */}
        <span className="lg:hidden font-serif text-4xl text-gold-500/40 leading-none mb-5 block">{s.n}</span>

        {/* Icona */}
        <div className={`w-12 h-12 border flex items-center justify-center mb-5 transition-all duration-500
          ${isActive ? 'bg-gold-500 border-gold-500' : 'border-wood-200'}`}>
          <s.icon size={22} className={`transition-colors duration-500 ${isActive ? 'text-white' : 'text-wood-400'}`} />
        </div>

        {/* Separatore */}
        <div className={`h-px mb-5 transition-all duration-500 ${isActive ? 'bg-gold-500/50' : 'bg-wood-200'}`} />

        {/* Titolo */}
        <h3 className={`font-serif text-xl font-normal mb-3 leading-tight transition-colors duration-300
          ${isActive ? 'text-gold-700' : 'text-wood-900'}`}>
          {s.title}
        </h3>

        {/* Descrizione */}
        <p className={`text-sm font-light leading-relaxed transition-colors duration-300
          ${isActive ? 'text-wood-700' : 'text-wood-500'}`}>
          {s.desc}
        </p>
      </div>
    </div>
  );
}

function Process() {
  const [headerRef, headerInView] = useInView();
  const [active, setActive] = React.useState(null);

  return (
    <section className="bg-cream pt-24 lg:pt-32 pb-10 lg:pb-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* Header */}
        <div ref={headerRef} className={`flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6 transition-all duration-700 ${headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div>
            <p className="section-label mb-4">Come lavoriamo</p>
            <span className="gold-line" />
            <h2 className="section-title">Dal contatto <em className="italic">alla consegna</em></h2>
          </div>
          <p className="text-wood-600 font-light text-base max-w-xs leading-relaxed">
            Sei passi precisi, zero sorprese, un risultato impeccabile.
          </p>
        </div>

        {/* Linea connettore orizzontale (desktop only) */}
        <div className="hidden lg:block relative h-px mb-0 mt-[76px]">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
        </div>

        {/* 6 step in fila */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 lg:gap-3 lg:-mt-[76px]">
          {steps.map((s, i) => (
            <ProcessStep key={s.n} s={s} i={i} active={active} setActive={setActive} />
          ))}
        </div>

      </div>
    </section>
  );
}

export default function Services() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <PageHero />

      {/* Intro */}
      <div className="bg-cream py-14 lg:py-20 text-center px-6">
        <p className="section-label">Tutto quello che facciamo</p>
        <span className="block w-10 h-px bg-gold-500 mx-auto my-5" />
        <h2 className="font-serif text-4xl md:text-5xl text-wood-900 font-normal max-w-2xl mx-auto leading-tight">
          Dalla progettazione<br /><em className="italic text-gold-600">all&rsquo;installazione</em>
        </h2>
        <p className="text-wood-700 font-light text-base mt-5 max-w-lg mx-auto leading-relaxed">
          Un unico interlocutore per tutto il progetto. Dalla prima consulenza gratuita fino all&rsquo;installazione finale, senza sorprese.
        </p>
      </div>

      {/* Servizi alternati */}
      <div className="bg-cream">
        {services.map((s, i) => (
          <ServiceRow key={s.title} s={s} i={i} />
        ))}
      </div>

      {/* Processo integrato */}
      <Process />

      {/* CTA */}
      <section className="bg-cream pt-10 lg:pt-14 pb-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-10">
          <div>
            <p className="section-label mb-3">Pronti a iniziare?</p>
            <span className="gold-line" />
            <h2 className="font-serif text-4xl lg:text-5xl text-wood-900 font-normal max-w-md leading-tight">
              Hai un progetto<br /><em className="italic">in mente?</em>
            </h2>
            <p className="text-wood-700 font-light text-base mt-4 max-w-sm leading-relaxed">
              Contattaci per una consulenza gratuita e senza impegno. Costruiamo insieme la soluzione perfetta.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link to="/contatti" className="btn-gold">Consulenza gratuita</Link>
            <a href="tel:+393398947014" className="btn-outline-dark">Chiamaci ora</a>
          </div>
        </div>
      </section>
    </>
  );
}
