import { useInView } from '../hooks/useInView';
import { TbAward, TbHammer, TbRulerMeasure, TbShieldCheck } from 'react-icons/tb';

const values = [
  {
    icon: TbHammer,
    title: 'Artigianalità',
    description:
      'Ogni pezzo nasce dalle mani di maestri artigiani con decenni di esperienza, che mettono cura e passione in ogni fase della lavorazione.',
  },
  {
    icon: TbRulerMeasure,
    title: 'Su Misura',
    description:
      'Nessun elemento standard. Tutto viene progettato e costruito attorno alle esigenze, agli spazi e al gusto unico di ogni cliente.',
  },
  {
    icon: TbAward,
    title: 'Qualità',
    description:
      'Selezioniamo i migliori materiali e utilizziamo tecnologie avanzate, senza mai compromettere sulla qualità del risultato finale.',
  },
  {
    icon: TbShieldCheck,
    title: 'Affidabilità',
    description:
      'Rispettiamo tempi e preventivi. Dalla prima consulenza all\'installazione finale, manteniamo ogni impegno preso con il cliente.',
  },
];

export default function Values() {
  const [titleRef, titleInView] = useInView();
  const [gridRef, gridInView]   = useInView();

  return (
    <section className="bg-wood-950 py-24 lg:py-36 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-px h-full bg-gold-500/10" />
      <div className="absolute top-0 right-0 w-px h-full bg-gold-500/10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="section-label text-gold-400">Il nostro impegno</p>
          <span className="block w-10 h-px bg-gold-500 mx-auto my-5" />
          <h2 className="section-title-light">
            Perché scegliere{' '}
            <em className="italic text-gold-300">Pea Wood Design</em>
          </h2>
        </div>

        {/* Values grid */}
        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <div
              key={v.title}
              className={`text-center group transition-all duration-700 ${
                gridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Icon circle */}
              <div className="w-16 h-16 border border-gold-500/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:border-gold-500 transition-colors duration-300">
                <v.icon size={26} className="text-gold-500" />
              </div>
              <h3 className="font-serif text-white text-xl font-normal mb-3">{v.title}</h3>
              <p className="font-sans text-white/50 text-sm font-light leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>

        {/* Separator quote */}
        <div
          className={`mt-20 pt-16 border-t border-white/10 text-center transition-all duration-1000 delay-500 ${
            gridInView ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <blockquote className="font-serif text-xl md:text-2xl text-white/80 italic font-light max-w-3xl mx-auto leading-relaxed">
            &ldquo;Il legno non è solo un materiale, è il filo conduttore di storie
            che durano nel tempo. Ogni arredo che realizziamo è destinato a essere
            tramandato.&rdquo;
          </blockquote>
          <p className="font-sans text-gold-500 text-xs tracking-[0.3em] uppercase mt-6">
            Pea Wood Design — Dal 1975
          </p>
        </div>
      </div>
    </section>
  );
}
