import { useState, useEffect } from 'react';
import { useInView } from '../hooks/useInView';
import { TbCheck, TbHammer, TbRuler2, TbPaint, TbTools, TbFileText, TbLeaf, TbAward, TbUsers } from 'react-icons/tb';
import PhoneInput from '../components/PhoneInput';

/* ── Hero ───────────────────────────────────────────────── */
function PageHero() {
  return (
    <section className="relative h-[55vh] min-h-[420px] flex items-end pb-20 pt-36">
      <div className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80)' }} />
      <div className="absolute inset-0 bg-gradient-to-t from-wood-950 via-wood-950/55 to-wood-950/15" />
      <div className="absolute inset-0 bg-gradient-to-r from-wood-950/40 to-transparent" />
      <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-gold-500/30 pointer-events-none hidden md:block" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-gold-500/30 pointer-events-none hidden md:block" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        <p className="section-label text-gold-400 mb-4">Entra nel team</p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-normal leading-tight drop-shadow-lg">
          Lavora con Noi
        </h1>
        <div className="flex items-center gap-3 mt-6">
          <div className="w-14 h-px bg-gold-500" />
          <div className="w-2 h-2 rounded-full bg-gold-500/50" />
        </div>
      </div>
    </section>
  );
}

/* ── Perché noi ─────────────────────────────────────────── */
const perks = [
  { icon: TbHammer,  title: 'Artigianalità vera',   desc: 'Lavori ogni giorno con materiali pregiati e tecnologie di ultima generazione, in un ambiente dove la qualità non è mai negoziabile.' },
  { icon: TbUsers,   title: 'Team affiatato',        desc: 'Un\'azienda a conduzione familiare da quasi cinquant\'anni. Qui le persone restano, crescono e si sentono parte di qualcosa di duraturo.' },
  { icon: TbAward,   title: 'Formazione continua',   desc: 'Investiamo nella crescita dei nostri collaboratori con corsi tecnici, aggiornamenti su nuove lavorazioni e affiancamento esperto.' },
  { icon: TbLeaf,    title: 'Ambiente sano',         desc: 'Sede moderna a Rovato (BS), laboratorio organizzato e sicuro, materiali certificati. Il benessere di chi lavora qui è una priorità.' },
];

function WhyUs() {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
      <p className="section-label mb-3">Perché sceglierci</p>
      <span className="gold-line" />
      <h2 className="font-serif text-3xl text-wood-900 font-normal mb-8 leading-tight">
        Un posto dove il<br /><em className="italic">lavoro ha valore</em>
      </h2>
      <div className="space-y-6">
        {perks.map((p, i) => (
          <div
            key={p.title}
            className={`flex gap-4 transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
            style={{ transitionDelay: `${i * 80 + 200}ms` }}
          >
            <div className="w-10 h-10 border border-gold-500/30 flex items-center justify-center shrink-0 mt-0.5">
              <p.icon size={17} className="text-gold-500" />
            </div>
            <div>
              <h3 className="font-serif text-wood-900 text-base font-normal mb-1">{p.title}</h3>
              <p className="text-wood-500 text-sm font-light leading-relaxed">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Posizioni aperte */}
      <div className="mt-12 border-t border-wood-200 pt-10">
        <p className="text-[10px] tracking-[0.3em] uppercase text-gold-600 font-sans mb-5">Posizioni aperte</p>
        {[
          { icon: TbHammer,   role: 'Falegname / Operatore CNC',         dept: 'Reparto Produzione' },
          { icon: TbPaint,    role: 'Verniciatore industriale',           dept: 'Reparto Finitura' },
          { icon: TbTools,    role: 'Addetto Installazione Arredi',       dept: 'Reparto Installazione' },
          { icon: TbRuler2,   role: 'Disegnatore CAD / Progettista',      dept: 'Reparto Progettazione' },
          { icon: TbFileText, role: 'Commerciale / Consulente clienti',   dept: 'Reparto Commerciale' },
        ].map((pos) => (
          <div key={pos.role} className="flex items-center gap-3 py-3 border-b border-wood-100 last:border-b-0 group">
            <pos.icon size={15} className="text-gold-500 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-wood-800 font-normal group-hover:text-gold-600 transition-colors duration-300">{pos.role}</p>
              <p className="text-[10px] tracking-[0.15em] uppercase text-wood-400 font-sans">{pos.dept}</p>
            </div>
            <div className="w-2 h-2 rounded-full bg-green-400 shrink-0" title="Posizione aperta" />
          </div>
        ))}
        <p className="text-xs text-wood-400 font-light mt-4 leading-relaxed">
          Non trovi il tuo ruolo? Invia comunque una candidatura spontanea: conserviamo ogni CV e ti ricontattiamo appena si apre un'opportunità adatta.
        </p>
      </div>
    </div>
  );
}

/* ── Form candidatura ───────────────────────────────────── */
const reparti = ['Progettazione', 'Produzione', 'Finitura', 'Installazione', 'Commerciale', 'Non specificato'];
const contratti = ['Contratto a tempo indeterminato', 'Contratto a tempo determinato', 'Stage / Tirocinio', 'Apprendistato'];

function ApplicationForm() {
  const [form, setForm] = useState({ nome: '', email: '', prefisso: '+39', telefono: '', reparto: '', contratto: '', motivazione: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [ref, inView] = useInView();

  const validate = () => {
    const e = {};
    if (!form.nome.trim())        e.nome        = 'Campo obbligatorio';
    if (!form.email.trim())       e.email       = 'Campo obbligatorio';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email non valida';
    if (!form.motivazione.trim()) e.motivazione = 'Campo obbligatorio';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
  };

  const cls = (field) =>
    `w-full bg-cream border ${errors[field] ? 'border-red-400' : 'border-wood-200'} px-4 py-3.5 text-sm font-light text-wood-900 placeholder-wood-300 focus:outline-none focus:border-gold-500 transition-colors duration-300`;

  if (submitted) return (
    <div className="flex flex-col items-center justify-center py-20 gap-5 text-center">
      <div className="w-16 h-16 bg-gold-500 flex items-center justify-center">
        <TbCheck size={30} className="text-white" />
      </div>
      <h3 className="font-serif text-2xl text-wood-900">Candidatura inviata!</h3>
      <p className="text-wood-500 font-light max-w-sm leading-relaxed">
        Grazie per il tuo interesse. Valuteremo il tuo profilo e ti contatteremo il prima possibile.
      </p>
      <button
        onClick={() => { setSubmitted(false); setForm({ nome: '', email: '', prefisso: '+39', telefono: '', reparto: '', contratto: '', motivazione: '' }); }}
        className="btn-outline-dark mt-2"
      >
        Invia un'altra candidatura
      </button>
    </div>
  );

  return (
    <div ref={ref} className={`transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
      <h2 className="font-serif text-2xl text-wood-900 mb-2">La tua candidatura</h2>
      <p className="text-wood-500 font-light text-sm mb-8 leading-relaxed">
        Compila il modulo con i tuoi dati e una breve lettera di presentazione. Allega il curriculum inviandolo a{' '}
        <a href="mailto:lavora@falegnameriapea.it" className="text-gold-600 hover:underline">lavora@falegnameriapea.it</a>.
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Nome + Email */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <input name="nome" value={form.nome} onChange={handleChange}
              placeholder="Nome e Cognome *" className={cls('nome')} />
            {errors.nome && <p className="text-red-400 text-xs mt-1">{errors.nome}</p>}
          </div>
          <div>
            <input name="email" type="email" value={form.email} onChange={handleChange}
              placeholder="Email *" className={cls('email')} />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
          </div>
        </div>

        {/* Telefono + Reparto */}
        <div className="grid md:grid-cols-2 gap-4">
          <PhoneInput
            prefix={form.prefisso}
            number={form.telefono}
            onChange={(p, n) => {
              setForm((f) => ({ ...f, prefisso: p, telefono: n }));
              if (errors.telefono) setErrors((e) => ({ ...e, telefono: '' }));
            }}
            bg="cream"
          />
          <select name="reparto" value={form.reparto} onChange={handleChange}
            className={`${cls('reparto')} appearance-none cursor-pointer`}>
            <option value="">Reparto di interesse</option>
            {reparti.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        {/* Tipo contratto */}
        <select name="contratto" value={form.contratto} onChange={handleChange}
          className={`${cls('contratto')} appearance-none cursor-pointer`}>
          <option value="">Tipo di collaborazione cercata</option>
          {contratti.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>

        {/* Lettera di presentazione */}
        <div>
          <textarea name="motivazione" value={form.motivazione} onChange={handleChange}
            placeholder="Raccontaci chi sei, cosa sai fare e perché vorresti entrare nel team Pea Wood Design... *"
            rows={7} className={`${cls('motivazione')} resize-none`} />
          {errors.motivazione && <p className="text-red-400 text-xs mt-1">{errors.motivazione}</p>}
        </div>

        {/* CV reminder */}
        <div className="bg-gold-500/8 border border-gold-500/25 p-4 flex gap-3 items-start">
          <div className="w-1 h-full bg-gold-500 self-stretch shrink-0 rounded" />
          <p className="text-sm text-wood-700 font-light leading-relaxed">
            <span className="font-normal text-wood-900">Allegare il CV:</span> invia il tuo curriculum a{' '}
            <a href="mailto:lavora@falegnameriapea.it" className="text-gold-600 hover:underline font-normal">
              lavora@falegnameriapea.it
            </a>{' '}
            con oggetto <em>"Candidatura – [Il tuo nome]"</em>.
          </p>
        </div>

        <button type="submit" className="btn-gold w-full md:w-auto px-10">
          Invia la candidatura
        </button>
      </form>
    </div>
  );
}

/* ── Export ─────────────────────────────────────────────── */
export default function Candidature() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <PageHero />
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            <WhyUs />
            <ApplicationForm />
          </div>
        </div>
      </section>
    </>
  );
}
