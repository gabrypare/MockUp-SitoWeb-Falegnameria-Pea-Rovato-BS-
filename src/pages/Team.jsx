import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useInView';
import { TbRuler2, TbHammer, TbPaint, TbTools, TbFileText, TbArrowRight, TbChevronDown } from 'react-icons/tb';

/* ── Animated number counter ────────────────────────────── */
function Counter({ to, suffix = '' }) {
  const [ref, inView] = useInView();
  const [val, setVal] = useState(0);
  const ran = useRef(false);
  useEffect(() => {
    if (!inView || ran.current) return;
    ran.current = true;
    const t0 = performance.now();
    const dur = 1400;
    const tick = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      const ease = 1 - (1 - p) ** 3;
      setVal(Math.round(ease * to));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

/* ── Department badge colors ─────────────────────────────── */
const DEPT_STYLE = {
  Direzione:     'bg-gold-500 text-white',
  Progettazione: 'bg-wood-700 text-gold-300',
  Produzione:    'bg-wood-800 text-gold-300',
  Finitura:      'bg-wood-600 text-white',
  Installazione: 'bg-wood-900 text-gold-400',
  Commerciale:   'bg-wood-500 text-white',
};

/* ── Hero ───────────────────────────────────────────────── */
function PageHero() {
  return (
    <section className="relative h-[75vh] min-h-[560px] flex items-center pb-32 pt-36">
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80)' }} />
      {/* Leggero velo solo sul fondo per la leggibilità del testo */}
      <div className="absolute inset-0 bg-gradient-to-t from-wood-950/75 via-wood-950/20 to-transparent" />
      {/* Velo laterale sinistro molto leggero */}
      <div className="absolute inset-0 bg-gradient-to-r from-wood-950/40 to-transparent" />
      <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-gold-500/40 pointer-events-none hidden md:block" />
      <div className="absolute top-8 right-8 w-12 h-12 border-t border-r border-gold-500/40 pointer-events-none hidden md:block" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 w-full">
        <p className="section-label text-gold-400 mb-4">Persone e reparti</p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-normal leading-tight drop-shadow-lg">
          Il Nostro Team
        </h1>
        <div className="flex items-center gap-3 mt-6">
          <div className="w-14 h-px bg-gold-500" />
          <div className="w-2 h-2 rounded-full bg-gold-500/60" />
        </div>
        <p className="text-white/70 font-light text-base mt-5 max-w-md leading-relaxed drop-shadow">
          Cinquant'anni di passione artigianale portati avanti da 23 professionisti in cinque reparti specializzati.
        </p>
      </div>
    </section>
  );
}

/* ── Company stats — card flottante sulla hero ──────────── */
const companyStats = [
  { to: 23,   suffix: '',  label: 'Collaboratori' },
  { to: 5,    suffix: '',  label: 'Reparti' },
  { to: 49,   suffix: '+', label: 'Anni di attività' },
  { to: 1000, suffix: '+', label: 'Progetti completati' },
];

function OrgStats() {
  const [ref, inView] = useInView();
  return (
    <div className="relative z-20 -mt-16 px-6 lg:px-20 mb-0">
      <div
        ref={ref}
        className="max-w-4xl mx-auto bg-white shadow-[0_20px_60px_rgba(0,0,0,0.18)] grid grid-cols-2 md:grid-cols-4"
      >
        {companyStats.map((s, i) => (
          <div
            key={s.label}
            className={`py-8 px-4 text-center relative transition-all duration-700
              ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            {/* Linea dorata in cima a ogni cella */}
            <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gold-500/50" />
            <p className="font-serif text-3xl md:text-4xl text-wood-900 leading-none font-normal">
              <Counter to={s.to} suffix={s.suffix} />
            </p>
            <div className="w-6 h-px bg-gold-500 mx-auto my-2.5" />
            <p className="text-[9.5px] tracking-[0.28em] uppercase text-wood-500 font-sans">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Divisions data ─────────────────────────────────────── */
const divisions = [
  {
    n: '01', icon: TbRuler2,
    title: 'Reparto Progettazione',
    sub: 'Design · CAD/CAM · Rendering 3D',
    desc: 'Il cuore creativo dell\'azienda. I nostri progettisti traducono ogni esigenza in disegni tecnici precisi, render fotorealistici e computi metrici pronti per la produzione — così puoi vedere il risultato finale ancora prima che il primo pezzo di legno venga tagliato.',
    s1v: 4, s1l: 'Progettisti', s2v: 6, s2l: 'Software CAD', s2s: '',
  },
  {
    n: '02', icon: TbHammer,
    title: 'Reparto Produzione',
    sub: 'CNC · Falegnameria · Assemblaggio',
    desc: 'Il polmone operativo. Macchine CNC di ultima generazione e artigiani esperti lavorano fianco a fianco per trasformare ogni file di progetto in un mobile finito: dalla prima passata di fresatura all\'assemblaggio strutturale finale.',
    s1v: 8, s1l: 'Artigiani', s2v: 5, s2l: 'Macchine CNC', s2s: '',
  },
  {
    n: '03', icon: TbPaint,
    title: 'Reparto Finitura',
    sub: 'Verniciatura · Lacche · Oli naturali',
    desc: 'La finitura è ciò che trasforma un mobile ben costruito in un\'opera d\'artigianato. Operiamo con verniciatura a cabina, vernici all\'acqua ecologiche, oli naturali per legni pregiati e lacche opache o lucide. Oltre 50 finiture disponibili, nessun compromesso.',
    s1v: 3, s1l: 'Specialisti', s2v: 50, s2l: 'Finiture disponibili', s2s: '+',
  },
  {
    n: '04', icon: TbTools,
    title: 'Reparto Installazione',
    sub: 'Posa · Logistica · Post-vendita',
    desc: 'Il team di posa porta il progetto a compimento direttamente sul cantiere. Protezione dei pavimenti, posa millimetrica, smaltimento degli imballaggi e collaudo finale: lasciamo ogni spazio pulito e perfetto, senza che tu debba pensare a nulla.',
    s1v: 5, s1l: 'Installatori', s2v: 80, s2l: 'Cantieri/anno', s2s: '',
  },
  {
    n: '05', icon: TbFileText,
    title: 'Reparto Commerciale',
    sub: 'Consulenza · Preventivi · Relazioni',
    desc: 'Il volto dell\'azienda verso il cliente. Il reparto commerciale gestisce ogni relazione dal primo contatto alla consegna finale, garantendo preventivi trasparenti, tempi certi e un\'assistenza costante. Prima consulenza sempre gratuita.',
    s1v: 3, s1l: 'Consulenti', s2v: 120, s2l: 'Clienti/anno', s2s: '+',
  },
];

/* ── Single accordion row ───────────────────────────────── */
function DivisionRow({ d, i, isOpen, onToggle }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`border-b border-wood-200 last:border-b-0 transition-all duration-700
        ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}
      style={{ transitionDelay: `${i * 80}ms` }}
    >
      {/* Clickable header row */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-5 md:gap-7 py-7 text-left group"
      >
        {/* Number */}
        <span className={`font-serif text-4xl md:text-5xl leading-none font-normal shrink-0 w-14 transition-colors duration-400
          ${isOpen ? 'text-gold-500' : 'text-wood-300 group-hover:text-gold-400'}`}>
          {d.n}
        </span>

        {/* Icon box */}
        <div className={`w-11 h-11 border flex items-center justify-center shrink-0 transition-all duration-400
          ${isOpen ? 'bg-gold-500 border-gold-500' : 'border-wood-300 group-hover:border-gold-400'}`}>
          <d.icon size={19}
            className={`transition-colors duration-400 ${isOpen ? 'text-white' : 'text-wood-500 group-hover:text-gold-500'}`} />
        </div>

        {/* Title + sub */}
        <div className="flex-1 min-w-0">
          <h3 className={`font-serif text-xl md:text-2xl lg:text-3xl font-normal leading-tight transition-colors duration-300
            ${isOpen ? 'text-wood-950' : 'text-wood-700 group-hover:text-wood-900'}`}>
            {d.title}
          </h3>
          <p className={`text-[9.5px] tracking-[0.24em] uppercase font-sans mt-1 transition-colors duration-300
            ${isOpen ? 'text-gold-600' : 'text-wood-400 group-hover:text-gold-500'}`}>
            {d.sub}
          </p>
        </div>

        {/* Chevron */}
        <TbChevronDown
          size={20}
          className={`shrink-0 transition-all duration-400
            ${isOpen ? 'rotate-180 text-gold-500' : 'rotate-0 text-wood-400 group-hover:text-gold-400'}`}
        />
      </button>

      {/* Expandable content */}
      <div className={`overflow-hidden transition-all duration-500 ease-in-out
        ${isOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="pb-10 pl-0 md:pl-[76px] grid md:grid-cols-[1fr_auto] gap-6 md:gap-8 items-start">
          {/* Left: gold bar + description */}
          <div className="flex gap-5 items-start">
            <div className="w-0.5 bg-gold-500 self-stretch shrink-0 hidden md:block" />
            <p className="text-wood-600 font-light leading-relaxed text-base">{d.desc}</p>
          </div>

          {/* Right: stats */}
          <div className="flex gap-8 shrink-0 ml-0 md:ml-4">
            <div className="text-center min-w-[60px]">
              <p className="font-serif text-4xl text-wood-900 leading-none">
                <Counter to={d.s1v} />
              </p>
              <div className="w-6 h-px bg-gold-500 mx-auto my-2.5" />
              <p className="text-[8.5px] tracking-[0.2em] uppercase text-wood-500">{d.s1l}</p>
            </div>
            <div className="w-px bg-wood-200 self-stretch" />
            <div className="text-center min-w-[60px]">
              <p className="font-serif text-4xl text-wood-900 leading-none">
                <Counter to={d.s2v} suffix={d.s2s} />
              </p>
              <div className="w-6 h-px bg-gold-500 mx-auto my-2.5" />
              <p className="text-[8.5px] tracking-[0.2em] uppercase text-wood-500">{d.s2l}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Divisions section ──────────────────────────────────── */
function Divisions() {
  const [headerRef, headerInView] = useInView();
  const [active, setActive] = useState(0);

  const toggle = (i) => setActive(active === i ? -1 : i);

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* Header */}
        <div ref={headerRef}
          className={`mb-14 transition-all duration-700 ${headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <p className="section-label mb-4">Come siamo strutturati</p>
              <span className="gold-line" />
              <h2 className="section-title">I nostri <em className="italic">reparti</em></h2>
            </div>
            <p className="text-wood-500 font-light text-base max-w-sm leading-relaxed lg:text-right">
              Clicca su un reparto per scoprire come lavora e chi ne fa parte.
            </p>
          </div>
        </div>

        {/* Accordion */}
        <div className="border-t border-wood-200">
          {divisions.map((d, i) => (
            <DivisionRow
              key={d.n}
              d={d}
              i={i}
              isOpen={active === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

/* ── Team data ──────────────────────────────────────────── */
const team = [
  {
    name: 'Marco Pea',
    role: 'Fondatore & Amministratore',
    dept: 'Direzione',
    bio: 'Artigiano di cuore e imprenditore di visione, Marco ha fondato l\'azienda nel 1975 con la certezza che il legno lavorato con cura è destinato a durare generazioni.',
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Luca Pea',
    role: 'Responsabile di Produzione',
    dept: 'Produzione',
    bio: 'Seconda generazione della famiglia Pea. Luca supervisiona l\'intero ciclo produttivo unendo l\'istinto artigianale alle più moderne tecniche CNC.',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Elena Rossetti',
    role: 'Lead Interior Designer',
    dept: 'Progettazione',
    bio: 'Laureata in Architettura d\'Interni al Politecnico di Milano. Elena porta una visione moderna e raffinata in ogni progetto, dalla cucina su misura all\'allestimento alberghiero.',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Davide Mauri',
    role: 'Capo Reparto CNC',
    dept: 'Produzione',
    bio: 'Quindici anni davanti a macchinari a controllo numerico. Davide garantisce la precisione millimetrica che distingue ogni pezzo Pea Wood Design.',
    img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Francesca Lombardi',
    role: 'Responsabile Commerciale',
    dept: 'Commerciale',
    bio: 'Con profonda conoscenza del settore e comunicazione efficace, Francesca accompagna ogni cliente dalla prima consulenza fino alla firma del contratto.',
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Andrea Conti',
    role: 'Capo Installatori',
    dept: 'Installazione',
    bio: 'Andrea coordina il team di posa con puntualità e cura dei dettagli. Nessun cantiere è troppo complesso: ogni installazione è un\'opera a sé.',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  },
];

function TeamCard({ m, i }) {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(false);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`cursor-default transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${i * 100}ms` }}
    >
      {/* Photo */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
        <img
          src={m.img}
          alt={m.name}
          className="w-full h-full object-cover transition-all duration-700"
          style={{
            filter: hovered ? 'grayscale(0%)' : 'grayscale(75%)',
            transform: hovered ? 'scale(1.06)' : 'scale(1)',
          }}
        />
        {/* Overlay */}
        <div className={`absolute inset-0 bg-wood-950 transition-all duration-500 ${hovered ? 'opacity-0' : 'opacity-15'}`} />
        {/* Dept badge */}
        <div className="absolute top-4 left-4">
          <span className={`text-[8.5px] tracking-[0.25em] uppercase font-sans px-3 py-1.5 ${DEPT_STYLE[m.dept] || 'bg-wood-700 text-gold-300'}`}>
            {m.dept}
          </span>
        </div>
        {/* Bottom gold reveal line */}
        <div
          className="absolute bottom-0 left-0 h-0.5 bg-gold-500 transition-all duration-500 ease-out"
          style={{ width: hovered ? '100%' : '0%' }}
        />
      </div>

      {/* Info card */}
      <div className={`bg-white border-x border-b transition-all duration-300
        ${hovered ? 'border-gold-300/50 shadow-[0_8px_30px_rgba(196,147,63,0.12)]' : 'border-wood-100'}`}>
        <div className="p-6">
          <h3 className="font-serif text-wood-950 text-xl font-normal leading-tight mb-0.5">
            {m.name}
          </h3>
          <p className="text-[9px] tracking-[0.22em] uppercase text-gold-600 font-sans mb-4">
            {m.role}
          </p>
          <div className="h-px bg-wood-100 mb-4" />
          <p className="text-wood-500 text-sm font-light leading-relaxed">{m.bio}</p>
        </div>
      </div>
    </div>
  );
}

function TeamSection() {
  const [headerRef, headerInView] = useInView();
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <div ref={headerRef}
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6
            transition-all duration-700 ${headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div>
            <p className="section-label mb-4">Le persone</p>
            <span className="gold-line" />
            <h2 className="section-title">Le mani <em className="italic">dietro il legno</em></h2>
          </div>
          <p className="text-wood-600 font-light text-base max-w-xs leading-relaxed">
            Ogni progetto porta il segno di persone che amano il proprio lavoro. Ecco chi siamo.
          </p>
        </div>

        {/* Team grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {team.map((m, i) => (
            <TeamCard key={m.name} m={m} i={i} />
          ))}
        </div>

        {/* Hiring note */}
        <div className="mt-16 border border-gold-400/25 p-7 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <p className="font-serif text-wood-900 text-lg font-normal leading-snug">
              Siamo sempre alla ricerca di talenti
            </p>
            <p className="text-wood-500 text-sm font-light mt-1.5">
              Artigiani, progettisti e installatori appassionati sono i benvenuti nel team.
            </p>
          </div>
          <Link to="/lavora-con-noi" className="btn-outline-dark shrink-0 flex items-center gap-2.5">
            Candidati <TbArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ── CTA ────────────────────────────────────────────────── */
function CTA() {
  return (
    <section className="bg-wood-950 py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-10">
        <div>
          <p className="section-label text-gold-400 mb-3">Costruiamo insieme</p>
          <span className="block w-10 h-px bg-gold-500 mb-5" />
          <h2 className="font-serif text-3xl md:text-4xl text-white font-normal leading-tight max-w-md">
            Hai un progetto<br /><em className="italic">in mente?</em>
          </h2>
          <p className="text-white/45 font-light text-base mt-4 max-w-sm leading-relaxed">
            Il nostro team è pronto ad ascoltarti. Prima consulenza gratuita, preventivo dettagliato entro 5 giorni.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
          <Link to="/contatti" className="btn-gold">Consulenza gratuita</Link>
          <a href="tel:+393398947014" className="btn-outline-white">Chiamaci ora</a>
        </div>
      </div>
    </section>
  );
}

/* ── Export ─────────────────────────────────────────────── */
export default function Team() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <PageHero />
      <OrgStats />
      <Divisions />
      <TeamSection />
      <CTA />
    </>
  );
}
