import { useState, useEffect } from 'react';
import { useInView } from '../hooks/useInView';
import { TbMapPin, TbPhone, TbMail, TbClock, TbCheck, TbBrandGoogle } from 'react-icons/tb';
import PhoneInput from '../components/PhoneInput';
import { HiStar } from 'react-icons/hi';

function PageHero() {
  return (
    <section className="relative h-[55vh] min-h-[420px] flex items-end pb-20 pt-36">
      <div className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1920&q=80)' }} />
      <div className="absolute inset-0 bg-gradient-to-t from-wood-950 via-wood-950/60 to-wood-950/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-wood-950/40 to-transparent" />
      <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-gold-500/30 pointer-events-none hidden md:block" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-gold-500/30 pointer-events-none hidden md:block" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        <p className="section-label text-gold-400 mb-4">Siamo a tua disposizione</p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-normal leading-tight">Contattaci</h1>
        <div className="flex items-center gap-3 mt-6">
          <div className="w-14 h-px bg-gold-500" />
          <div className="w-2 h-2 rounded-full bg-gold-500/50" />
        </div>
      </div>
    </section>
  );
}

const projectTypes = [
  'Cucina su misura', 'Armadio / Cabina', 'Bagno su misura',
  'Soggiorno / Libreria', 'Ufficio', 'Negozio / Showroom',
  'Ristorante / Bar', 'Hotel / Albergo', 'Serramenti e porte', 'Altro',
];

function ContactForm() {
  const [form, setForm]       = useState({ nome: '', email: '', prefisso: '+39', telefono: '', tipo: '', messaggio: '' });
  const [errors, setErrors]   = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [ref, inView] = useInView();

  const validate = () => {
    const e = {};
    if (!form.nome.trim())      e.nome      = 'Campo obbligatorio';
    if (!form.email.trim())     e.email     = 'Campo obbligatorio';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email non valida';
    if (!form.messaggio.trim()) e.messaggio = 'Campo obbligatorio';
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
    /*
      Collegare al backend di invio email.
      Opzioni: Formspree, EmailJS, Netlify Forms.
      Esempio Formspree: <form action="https://formspree.io/f/YOUR_ID" method="POST">
    */
    setSubmitted(true);
  };

  const cls = (field) =>
    `w-full bg-white border ${errors[field] ? 'border-red-400' : 'border-wood-200'} px-4 py-3.5 text-sm font-light text-wood-900 placeholder-wood-300 focus:outline-none focus:border-gold-500 transition-colors duration-300`;

  if (submitted) return (
    <div className="flex flex-col items-center justify-center py-20 gap-5 text-center">
      <div className="w-16 h-16 bg-gold-500 flex items-center justify-center">
        <TbCheck size={30} className="text-white" />
      </div>
      <h3 className="font-serif text-2xl text-wood-900">Messaggio inviato!</h3>
      <p className="text-wood-500 font-light max-w-sm leading-relaxed">
        Grazie per averci scritto. Ti risponderemo entro 24 ore lavorative.
      </p>
      <button onClick={() => { setSubmitted(false); setForm({ nome: '', email: '', prefisso: '+39', telefono: '', tipo: '', messaggio: '' }); }}
        className="btn-outline-dark mt-2">
        Invia un altro messaggio
      </button>
    </div>
  );

  return (
    <div ref={ref} className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
      <h2 className="font-serif text-2xl text-wood-900 mb-2">Scrivici</h2>
      <p className="text-wood-500 font-light text-sm mb-8 leading-relaxed">
        Compila il modulo e ti risponderemo entro un giorno lavorativo. Preventivo e sopralluogo sono sempre gratuiti.
      </p>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
        <div className="grid md:grid-cols-2 gap-4">
          <PhoneInput
            prefix={form.prefisso}
            number={form.telefono}
            onChange={(p, n) => {
              setForm((f) => ({ ...f, prefisso: p, telefono: n }));
              if (errors.telefono) setErrors((e) => ({ ...e, telefono: '' }));
            }}
            bg="white"
          />
          <select name="tipo" value={form.tipo} onChange={handleChange}
            className={`${cls('tipo')} appearance-none cursor-pointer text-${form.tipo ? 'wood-900' : 'wood-300'}`}>
            <option value="">Tipo di progetto</option>
            {projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <textarea name="messaggio" value={form.messaggio} onChange={handleChange}
            placeholder="Descrivi il tuo progetto: spazio disponibile, stile desiderato, tempistiche... *"
            rows={6} className={`${cls('messaggio')} resize-none`} />
          {errors.messaggio && <p className="text-red-400 text-xs mt-1">{errors.messaggio}</p>}
        </div>
        <button type="submit" className="btn-gold w-full md:w-auto">
          Invia la richiesta
        </button>
      </form>
    </div>
  );
}

/* ── Google Places integration ──────────────────────────────
   Variabili richieste in .env.local:
     VITE_GOOGLE_MAPS_KEY  →  chiave API Google (Maps JS + Places)
     VITE_GOOGLE_PLACE_ID  →  Place ID dell'attività su Google Maps
   ─────────────────────────────────────────────────────────── */
const MAPS_KEY = import.meta.env.VITE_GOOGLE_MAPS_KEY || '';
const PLACE_ID = import.meta.env.VITE_GOOGLE_PLACE_ID || '';

const FALLBACK = [
  { author_name: 'Marco B.',        author_loc: 'Brescia',       rating: 5, text: 'Cucina realizzata con una cura del dettaglio incredibile. Meticolosi, puntuali e sempre disponibili.' },
  { author_name: 'Giulia R.',       author_loc: 'Bergamo',       rating: 5, text: 'Hanno arredato il nostro ristorante e il risultato è straordinario. Qualità artigianale di altissimo livello.' },
  { author_name: 'Roberto F.',      author_loc: 'Lago di Garda', rating: 5, text: 'Per il nostro hotel scelta eccellente. Le camere hanno un\'atmosfera calda e raffinata che i nostri ospiti adorano.' },
  { author_name: 'Andrea & Chiara', author_loc: 'Chiari (BS)',   rating: 5, text: 'Cabina armadio e libreria su misura perfette. Il risultato ha superato le aspettative.' },
  { author_name: 'Laura C.',        author_loc: 'Rovato',        rating: 5, text: 'Il negozio è diventato elegantissimo. Tempi rispettati, preventivo rispettato. Ottimi professionisti.' },
];

function loadMapsScript(key) {
  return new Promise((resolve, reject) => {
    if (window.google?.maps?.places) { resolve(); return; }
    if (document.getElementById('gmap-places-script')) {
      const poll = setInterval(() => {
        if (window.google?.maps?.places) { clearInterval(poll); resolve(); }
      }, 80);
      return;
    }
    const s = document.createElement('script');
    s.id = 'gmap-places-script';
    s.src = `https://maps.googleapis.com/maps/api/js?key=${key}&libraries=places&language=it`;
    s.async = true;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

function useGoogleReviews() {
  const [state, setState] = useState({ reviews: FALLBACK, rating: 0, total: 0, live: false });

  useEffect(() => {
    if (!MAPS_KEY || !PLACE_ID) return;
    loadMapsScript(MAPS_KEY)
      .then(() => {
        const div = document.createElement('div');
        const svc = new window.google.maps.places.PlacesService(div);
        svc.getDetails(
          { placeId: PLACE_ID, fields: ['reviews', 'rating', 'user_ratings_total'] },
          (place, status) => {
            if (status === window.google.maps.places.PlacesServiceStatus.OK && place.reviews?.length) {
              setState({
                reviews: place.reviews.map((r) => ({
                  author_name: r.author_name,
                  author_loc:  r.relative_time_description,
                  author_url:  r.author_url,
                  photo:       r.profile_photo_url,
                  rating:      r.rating,
                  text:        r.text,
                })),
                rating: place.rating || 0,
                total:  place.user_ratings_total || 0,
                live:   true,
              });
            }
          }
        );
      })
      .catch(() => { /* usa fallback */ });
  }, []);

  return state;
}

function Testimonials() {
  const { reviews, rating, total, live } = useGoogleReviews();
  const [current, setCurrent] = useState(0);
  const [ref, inView] = useInView();

  const rev = reviews[current] || reviews[0];

  return (
    <div ref={ref} className={`transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <TbBrandGoogle size={18} className="text-gold-500" />
          <h3 className="font-serif text-xl text-wood-900">Recensioni Google</h3>
        </div>
        {live && rating > 0 && (
          <div className="flex items-center gap-1.5">
            <HiStar size={14} className="text-gold-400" />
            <span className="text-sm font-sans font-normal text-wood-800">{rating.toFixed(1)}</span>
            <span className="text-xs text-wood-400 font-light">({total})</span>
          </div>
        )}
      </div>

      {/* Card recensione */}
      <div
        key={current}
        className="bg-wood-50 border border-wood-200 p-6 mb-4 min-h-[180px]"
        style={{ animation: 'fadeSlide 0.4s ease-out' }}
      >
        {/* Stelle */}
        <div className="flex gap-0.5 mb-3">
          {Array.from({ length: rev.rating }).map((_, i) => (
            <HiStar key={i} size={14} className="text-gold-400" />
          ))}
        </div>

        {/* Testo */}
        <p className="text-wood-700 font-light text-sm leading-relaxed italic mb-4">
          &ldquo;{rev.text}&rdquo;
        </p>

        {/* Autore */}
        <div className="flex items-center gap-3">
          {rev.photo
            ? <img src={rev.photo} alt={rev.author_name} className="w-8 h-8 rounded-full object-cover" />
            : <div className="w-8 h-8 rounded-full bg-wood-200 flex items-center justify-center text-wood-500 text-xs font-sans font-normal">{rev.author_name[0]}</div>
          }
          <div>
            {rev.author_url
              ? <a href={rev.author_url} target="_blank" rel="noopener noreferrer"
                  className="font-sans text-wood-900 text-sm font-normal hover:text-gold-600 transition-colors duration-200">
                  {rev.author_name}
                </a>
              : <p className="font-sans text-wood-900 text-sm font-normal">{rev.author_name}</p>
            }
            <p className="text-wood-400 text-xs">{rev.author_loc}</p>
          </div>
        </div>
      </div>

      {/* Navigazione punti + link */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {reviews.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`h-1 transition-all duration-300 ${i === current ? 'w-6 bg-gold-500' : 'w-2 bg-wood-300 hover:bg-wood-500'}`} />
          ))}
        </div>
        <a
          href={`https://search.google.com/local/reviews?placeid=${PLACE_ID || 'ChIJ__placeholder__'}`}
          target="_blank" rel="noopener noreferrer"
          className="text-xs text-wood-400 hover:text-gold-600 transition-colors duration-300 font-light"
        >
          Tutte le recensioni →
        </a>
      </div>

      <style>{`@keyframes fadeSlide { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </div>
  );
}

function InfoPanel() {
  const [ref, inView] = useInView();
  const info = [
    { icon: TbMapPin, label: 'Indirizzo',   lines: ['Via Europa 54C', '25038 Rovato (BS)'] },
    { icon: TbPhone,  label: 'Telefono',    lines: ['+39 339 894 7014', '+39 030 772 1899'] },
    { icon: TbMail,   label: 'Email',       lines: ['info@falegnameriapea.it'] },
    { icon: TbClock,  label: 'Orari',       lines: ['Lun – Ven: 8:00 – 17:30', 'Sabato: 8:00 – 12:00'] },
  ];
  return (
    <div ref={ref} className={`space-y-6 transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'}`}>
      {info.map((i) => (
        <div key={i.label} className="flex gap-4">
          <div className="w-10 h-10 border border-gold-500/30 flex items-center justify-center shrink-0">
            <i.icon size={17} className="text-gold-500" />
          </div>
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-wood-400 font-light mb-1">{i.label}</p>
            {i.lines.map((l) => <p key={l} className="text-sm text-wood-700 font-light">{l}</p>)}
          </div>
        </div>
      ))}

      {/* Map */}
      <div className="overflow-hidden h-56 mt-2">
        <iframe title="Pea Wood Design sede"
          src="https://www.google.com/maps?q=Via+Europa+54C,+25038+Rovato+BS,+Italy&output=embed"
          width="100%" height="100%" style={{ border: 0 }}
          allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </div>
  );
}

export default function Contact() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <PageHero />
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Form (ampio) */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
            {/* Sidebar info */}
            <div className="space-y-12">
              <InfoPanel />
              <Testimonials />
            </div>
          </div>
          <p className="mt-12 text-xs text-wood-400 font-light">
            Pea Wood Design Srl — P.IVA 04631080985 — Iscritta al MePA
          </p>
        </div>
      </section>
    </>
  );
}
