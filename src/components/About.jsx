import { useInView } from '../hooks/useInView';

const stats = [
  { value: '50+', label: 'Anni di esperienza' },
  { value: '1000+', label: 'Progetti realizzati' },
  { value: '100%', label: 'Su misura' },
];

export default function About() {
  const [leftRef, leftInView]   = useInView();
  const [rightRef, rightInView] = useInView();
  const [statsRef, statsInView] = useInView();

  return (
    <section id="chi-siamo" className="bg-cream py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Image side */}
          <div
            ref={leftRef}
            className={`relative transition-all duration-1000 ${
              leftInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            {/* Main image */}
            <div className="relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80"
                alt="Artigiano al lavoro in falegnameria"
                className="w-full h-[500px] lg:h-[620px] object-cover"
              />
              {/* Gold accent frame */}
              <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 border border-gold-500/40 -z-10" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-wood-950 text-white p-6 shadow-2xl">
              <p className="font-serif text-4xl font-normal text-gold-400 leading-none">1975</p>
              <p className="font-sans text-xs tracking-[0.25em] uppercase text-white/70 mt-1">
                Anno di fondazione
              </p>
            </div>
          </div>

          {/* Text side */}
          <div
            ref={rightRef}
            className={`transition-all duration-1000 delay-200 ${
              rightInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <p className="section-label">La nostra storia</p>
            <span className="gold-line" />
            <h2 className="section-title mb-6">
              Artigianato d&apos;eccellenza,<br />
              <em className="italic">da oltre mezzo secolo</em>
            </h2>

            <p className="text-wood-600 font-light leading-relaxed mb-5">
              Nata a metà degli anni '70 in un piccolo laboratorio, Pea Wood Design si è
              evoluta fino a diventare un punto di riferimento per chi cerca arredi su misura
              di qualità superiore nella provincia di Brescia e oltre.
            </p>
            <p className="text-wood-600 font-light leading-relaxed mb-5">
              Progettiamo e realizziamo arredi personalizzati per il settore commerciale,
              dell&apos;ospitalità e del residenziale. Ogni pezzo nasce da un dialogo con il
              cliente: ascoltiamo, disegniamo, costruiamo e installiamo, con la meticolosità
              che solo l&apos;artigianato vero sa garantire.
            </p>
            <p className="text-wood-600 font-light leading-relaxed mb-10">
              Lavoriamo massello, multistrato e nobilitato con macchinari di ultima
              generazione, senza mai perdere di vista il valore del gesto artigianale e
              dell&apos;occhio esperto.
            </p>

            <button
              onClick={() => document.getElementById('contatti')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline-dark"
            >
              Parlaci del tuo progetto
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div
          ref={statsRef}
          className={`mt-24 grid grid-cols-3 gap-px bg-wood-200 transition-all duration-1000 ${
            statsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="bg-cream text-center py-10 px-6"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <p className="font-serif text-4xl md:text-5xl text-wood-900 font-normal">{s.value}</p>
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-wood-500 mt-2 font-light">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
