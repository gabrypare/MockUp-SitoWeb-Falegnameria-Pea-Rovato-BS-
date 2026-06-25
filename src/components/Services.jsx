import { useInView } from '../hooks/useInView';
import {
  TbRuler2, TbHammer, TbPaint, TbRulerMeasure, TbTools, TbFileText,
} from 'react-icons/tb';

const services = [
  {
    icon: TbRuler2,
    title: 'Progettazione',
    description:
      'Disegni tecnici personalizzati, render grafici 3D e computi metrici per visualizzare ogni dettaglio prima della realizzazione.',
  },
  {
    icon: TbHammer,
    title: 'Lavorazione del Legno',
    description:
      'Massello, multistrato e nobilitato lavorati con macchinari di ultima generazione e l\'esperienza di maestri artigiani.',
  },
  {
    icon: TbPaint,
    title: 'Verniciatura',
    description:
      'Finiture e verniciature di alta qualità: opaco, lucido, effetto naturale o laccato, per un risultato esteticamente impeccabile.',
  },
  {
    icon: TbRulerMeasure,
    title: 'Rilievi in Loco',
    description:
      'Misuriamo ogni angolo dello spazio con precisione millimetrica, per garantire un arredamento perfettamente a misura.',
  },
  {
    icon: TbTools,
    title: 'Assemblaggio e Posa',
    description:
      'Installazione professionale e meticolosa direttamente nel tuo spazio, con cura dei dettagli fino all\'ultimo millimetro.',
  },
  {
    icon: TbFileText,
    title: 'Preventivi Gratuiti',
    description:
      'Preventivi dettagliati e gratuiti, con trasparenza assoluta sui costi e sui tempi, senza sorprese.',
  },
];

export default function Services() {
  const [titleRef, titleInView] = useInView();
  const [gridRef, gridInView]   = useInView();

  return (
    <section id="servizi" className="bg-wood-950 py-24 lg:py-36">
      {/* Subtle texture */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 40px,
            rgba(255,255,255,0.05) 40px,
            rgba(255,255,255,0.05) 41px
          )`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="section-label text-gold-400">Cosa facciamo</p>
          <span className="block w-10 h-px bg-gold-500 mx-auto my-5" />
          <h2 className="section-title-light">I Nostri Servizi</h2>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-wood-800/50"
        >
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`bg-wood-950 p-10 group hover:bg-wood-900 transition-all duration-500 ${
                gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <s.icon
                size={30}
                className="text-gold-500 mb-5 group-hover:scale-110 transition-transform duration-300"
              />
              <h3 className="font-serif text-white text-xl font-normal mb-3">
                {s.title}
              </h3>
              <p className="font-sans text-white/50 font-light leading-relaxed text-sm">
                {s.description}
              </p>
              <span className="block w-6 h-px bg-gold-500/40 mt-6 group-hover:w-12 group-hover:bg-gold-500 transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
