import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useInView';
import { TbAward, TbHammer, TbRulerMeasure, TbShieldCheck, TbLeaf, TbTool } from 'react-icons/tb';

function PageHero() {
  return (
    <section className="relative h-[62vh] min-h-[480px] flex items-end pb-20 pt-36">
      <div className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80)' }} />
      <div className="absolute inset-0 bg-gradient-to-t from-wood-950 via-wood-950/60 to-wood-950/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-wood-950/40 to-transparent" />
      {/* Corner accents */}
      <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-gold-500/30 pointer-events-none hidden md:block" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-gold-500/30 pointer-events-none hidden md:block" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        <p className="section-label text-gold-400 mb-4">La nostra storia</p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-normal leading-tight">
          Chi Siamo
        </h1>
        <div className="flex items-center gap-3 mt-6">
          <div className="w-14 h-px bg-gold-500" />
          <div className="w-2 h-2 rounded-full bg-gold-500/50" />
        </div>
      </div>
    </section>
  );
}

function Story() {
  const [leftRef, leftInView]   = useInView();
  const [rightRef, rightInView] = useInView();
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div ref={leftRef} className={`relative transition-all duration-1000 ${leftInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80"
            alt="Laboratorio Pea Wood Design" className="w-full h-[400px] lg:h-[500px] object-cover" />
          <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 border border-gold-500/30 -z-10 hidden lg:block" />
          <div className="absolute -top-5 -left-5 bg-wood-950 p-6 shadow-2xl">
            <p className="font-serif text-4xl text-gold-400 leading-none">1975</p>
            <p className="text-[10px] tracking-[0.3em] uppercase text-white/60 mt-1">Fondazione</p>
          </div>
        </div>
        <div ref={rightRef} className={`transition-all duration-1000 delay-200 ${rightInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
          <p className="section-label">Le nostre radici</p>
          <span className="gold-line" />
          <h2 className="section-title mb-6">Un sogno nato<br /><em className="italic">in un piccolo laboratorio</em></h2>
          <p className="text-wood-600 font-light leading-relaxed mb-5">
            La storia di Pea Wood Design ha inizio a metà degli anni '70, in un piccolo laboratorio
            nel cuore di Rovato, nella provincia di Brescia. Tutto nasce dalla passione di un artigiano
            che credeva nel valore del lavoro fatto bene, nel rispetto per il legno e nella cura del cliente.
          </p>
          <p className="text-wood-600 font-light leading-relaxed mb-5">
            Cinquant'anni dopo, quella passione non si è spenta. Si è evoluta, cresciuta, affinata.
            Oggi Pea Wood Design è una realtà strutturata, con macchinari di ultima generazione e
            un team di professionisti, ma l'anima è rimasta quella di sempre: artigianale, meticolosa,
            attenta ai dettagli.
          </p>
          <p className="text-wood-600 font-light leading-relaxed">
            Progettiamo e realizziamo arredi personalizzati per il settore residenziale, commerciale
            e dell'ospitalità. Ogni pezzo è pensato per durare nel tempo, per raccontare chi lo abita
            e per aggiungere valore agli spazi in cui vive.
          </p>
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const milestones = [
    { year: '1975', title: 'La fondazione', desc: 'Apertura del primo laboratorio artigianale a Rovato (BS). Un\'idea, un tornio, tanta passione.' },
    { year: '1985', title: 'La crescita',   desc: 'Prime commesse per il settore commerciale. Il laboratorio si allarga, il team cresce.' },
    { year: '2000', title: 'L\'innovazione', desc: 'Investimento in macchinari CNC di ultima generazione. La tecnologia al servizio dell\'artigianato.' },
    { year: '2010', title: 'L\'ospitalità', desc: 'Ingresso nel settore alberghiero e della ristorazione. Nuovi mercati, stessa qualità.' },
    { year: 'Oggi', title: 'L\'eccellenza',  desc: 'Oltre 1.000 progetti completati, tre settori di intervento, una sola filosofia: qualità senza compromessi.' },
  ];
  const [ref, inView] = useInView();
  return (
    <section className="bg-wood-950 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="text-center mb-16">
          <p className="section-label text-gold-400">Come siamo arrivati qui</p>
          <span className="block w-10 h-px bg-gold-500 mx-auto my-5" />
          <h2 className="section-title-light">La nostra timeline</h2>
        </div>
        <div ref={ref} className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gold-500/20 hidden md:block" />
          {milestones.map((m, i) => (
            <div key={m.year}
              className={`relative flex flex-col md:flex-row gap-6 md:gap-0 mb-12 last:mb-0 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 120}ms` }}>
              {/* Left (anno) */}
              <div className="md:w-1/2 md:pr-12 md:text-right">
                <span className="font-serif text-3xl text-gold-400">{m.year}</span>
              </div>
              {/* Dot */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-2 w-3 h-3 rounded-full bg-gold-500 border-2 border-wood-950 ring-2 ring-gold-500/30" />
              {/* Right (content) */}
              <div className="md:w-1/2 md:pl-12">
                <h3 className="font-serif text-white text-lg font-normal mb-2">{m.title}</h3>
                <p className="text-white/50 text-sm font-light leading-relaxed">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const values = [
  { icon: TbHammer,       title: 'Artigianalità', desc: 'Ogni mobile nasce da mani esperte che conoscono il legno come pochi. L\'artigianato non è una scelta estetica, è un metodo di lavoro.' },
  { icon: TbRulerMeasure, title: 'Su misura',      desc: 'Nulla è standard. Tutto viene progettato e realizzato sulle esigenze specifiche del cliente, dello spazio e del progetto.' },
  { icon: TbAward,        title: 'Qualità',        desc: 'Selezioniamo i migliori materiali: massello pregiato, multistrato marino, nobilitati di alta gamma. La qualità si vede e si sente.' },
  { icon: TbShieldCheck,  title: 'Affidabilità',   desc: 'Rispettiamo ogni impegno preso: preventivi trasparenti, tempi certi, installazione professionale. Nessuna sorpresa.' },
  { icon: TbLeaf,         title: 'Sostenibilità',  desc: 'Utilizziamo legni certificati e vernici ecologiche. Rispettare l\'ambiente è parte della nostra filosofia produttiva.' },
  { icon: TbTool,         title: 'Tecnologia',     desc: 'Macchinari CNC di ultima generazione per precisione millimetrica, affiancati dalla mano artigiana per le finiture.' },
];

function Values() {
  const [ref, inView] = useInView();
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="text-center mb-16">
          <p className="section-label">Il nostro DNA</p>
          <span className="block w-10 h-px bg-gold-500 mx-auto my-5" />
          <h2 className="section-title">I nostri valori</h2>
        </div>
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <div key={v.title}
              className={`border border-wood-200 p-8 group hover:border-gold-400 hover:shadow-lg transition-all duration-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 80}ms` }}>
              <v.icon size={28} className="text-gold-500 mb-5" />
              <h3 className="font-serif text-wood-900 text-xl font-normal mb-3">{v.title}</h3>
              <p className="text-wood-500 text-sm font-light leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function CTA() {
  return (
    <section className="bg-wood-950 py-20 text-center">
      <div className="max-w-2xl mx-auto px-6">
        <p className="section-label text-gold-400 mb-4">Pronti a collaborare</p>
        <span className="block w-10 h-px bg-gold-500 mx-auto mb-8" />
        <h2 className="font-serif text-3xl md:text-4xl text-white font-normal mb-6">
          Hai un progetto da realizzare?
        </h2>
        <p className="text-white/50 font-light mb-10 leading-relaxed">
          Contattaci per una consulenza gratuita. Ascoltiamo, progettiamo e costruiamo — insieme.
        </p>
        <Link to="/contatti" className="btn-gold">Richiedi un preventivo gratuito</Link>
      </div>
    </section>
  );
}

export default function About() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <PageHero />
      <Story />
      <Timeline />
      <Values />
      <CTA />
    </>
  );
}
