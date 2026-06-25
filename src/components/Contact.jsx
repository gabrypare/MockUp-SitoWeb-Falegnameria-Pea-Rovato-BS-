import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { TbMapPin, TbPhone, TbMail, TbClock, TbCheck } from 'react-icons/tb';
import PhoneInput from './PhoneInput';

const projectTypes = [
  'Cucina su misura',
  'Arredamento residenziale',
  'Arredamento commerciale',
  'Arredamento ospitalità',
  'Serramenti & Porte',
  'Altro',
];

const contactInfo = [
  {
    icon: TbMapPin,
    label: 'Indirizzo',
    lines: ['Via Europa 54C', '25038 Rovato (BS)'],
  },
  {
    icon: TbPhone,
    label: 'Telefono',
    lines: ['+39 339 894 7014', '+39 030 772 1899'],
  },
  {
    icon: TbMail,
    label: 'Email',
    lines: ['info@falegnameriapea.it'],
  },
  {
    icon: TbClock,
    label: 'Orari',
    lines: ['Lun – Ven: 8:00 – 17:30', 'Sabato: 8:00 – 12:00'],
  },
];

export default function Contact() {
  const [form, setForm]         = useState({ nome: '', email: '', prefisso: '+39', telefono: '', tipo: '', messaggio: '' });
  const [errors, setErrors]     = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [titleRef, titleInView]   = useInView();
  const [formRef, formInView]     = useInView();

  const validate = () => {
    const e = {};
    if (!form.nome.trim())      e.nome      = 'Il nome è obbligatorio';
    if (!form.email.trim())     e.email     = 'L\'email è obbligatoria';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email non valida';
    if (!form.messaggio.trim()) e.messaggio = 'Il messaggio è obbligatorio';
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
      TODO: collegare a un servizio di invio email.
      Opzioni consigliate:
        - Formspree:  action="https://formspree.io/f/{ID}" method="POST"
        - EmailJS:    emailjs.sendForm('serviceID', 'templateID', formRef.current)
        - Netlify:    aggiungere data-netlify="true" al form
    */
    setSubmitted(true);
  };

  const inputClass = (field) =>
    `w-full bg-white border ${
      errors[field] ? 'border-red-400' : 'border-wood-200'
    } px-4 py-3.5 font-sans text-sm font-light text-wood-900 placeholder-wood-300 focus:outline-none focus:border-gold-500 transition-colors duration-300`;

  return (
    <section id="contatti" className="bg-wood-100 py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Header */}
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="section-label">Siamo a tua disposizione</p>
          <span className="block w-10 h-px bg-gold-500 mx-auto my-5" />
          <h2 className="section-title">Contattaci</h2>
          <p className="text-wood-500 font-light mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            Raccontaci il tuo progetto. Offriamo un sopralluogo e un preventivo
            completamente gratuiti, senza impegno.
          </p>
        </div>

        <div
          ref={formRef}
          className={`grid lg:grid-cols-5 gap-12 lg:gap-16 transition-all duration-1000 ${
            formInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-gold-500 flex items-center justify-center">
                  <TbCheck size={32} className="text-white" />
                </div>
                <h3 className="font-serif text-2xl text-wood-900">Messaggio inviato!</h3>
                <p className="text-wood-500 font-light max-w-sm leading-relaxed">
                  Grazie per averci contattato. Ti risponderemo entro 24 ore lavorative.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ nome: '', email: '', prefisso: '+39', telefono: '', tipo: '', messaggio: '' }); }}
                  className="btn-outline-dark mt-4"
                >
                  Nuovo messaggio
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <input
                      name="nome"
                      value={form.nome}
                      onChange={handleChange}
                      placeholder="Nome e Cognome *"
                      className={inputClass('nome')}
                    />
                    {errors.nome && <p className="text-red-400 text-xs mt-1 font-light">{errors.nome}</p>}
                  </div>
                  <div>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Indirizzo Email *"
                      className={inputClass('email')}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1 font-light">{errors.email}</p>}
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
                  <select
                    name="tipo"
                    value={form.tipo}
                    onChange={handleChange}
                    className={`${inputClass('tipo')} appearance-none cursor-pointer`}
                  >
                    <option value="">Tipo di progetto</option>
                    {projectTypes.map((pt) => (
                      <option key={pt} value={pt}>{pt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <textarea
                    name="messaggio"
                    value={form.messaggio}
                    onChange={handleChange}
                    placeholder="Descrivi il tuo progetto *"
                    rows={6}
                    className={`${inputClass('messaggio')} resize-none`}
                  />
                  {errors.messaggio && (
                    <p className="text-red-400 text-xs mt-1 font-light">{errors.messaggio}</p>
                  )}
                </div>

                <button type="submit" className="btn-gold w-full md:w-auto">
                  Invia la richiesta
                </button>
              </form>
            )}
          </div>

          {/* Info + Map */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contact info cards */}
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 border border-gold-500/30 flex items-center justify-center">
                    <info.icon size={18} className="text-gold-500" />
                  </div>
                  <div>
                    <p className="font-sans text-xs tracking-[0.2em] uppercase text-wood-400 font-light mb-1">
                      {info.label}
                    </p>
                    {info.lines.map((line) => (
                      <p key={line} className="font-sans text-sm text-wood-700 font-light">{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="overflow-hidden h-52">
              <iframe
                title="Pea Wood Design – Sede"
                src="https://www.google.com/maps?q=Via+Europa+54C,+25038+Rovato+BS,+Italy&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* P.IVA */}
            <p className="font-sans text-xs text-wood-400 font-light">
              Pea Wood Design Srl — P.IVA 04631080985 — Iscritta al MePA
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
