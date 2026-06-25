import { Link } from 'react-router-dom';
import { TbPhone, TbMail, TbMapPin, TbBrandInstagram, TbBrandWhatsapp } from 'react-icons/tb';

const pages = [
  { label: 'Chi Siamo',  to: '/chi-siamo' },
  { label: 'Il Team',    to: '/il-team' },
  { label: 'Servizi',    to: '/servizi' },
  { label: 'Portfolio',  to: '/portfolio' },
  { label: 'Contatti',   to: '/contatti' },
];

export default function Footer() {
  return (
    <footer className="bg-wood-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 pt-16 pb-8">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex flex-col mb-5">
              <span className="font-serif text-3xl font-bold text-white tracking-[0.15em] leading-none">PEA</span>
              <span className="font-sans text-[10px] text-gold-400 tracking-[0.5em] uppercase mt-1">wood design</span>
            </Link>
            <p className="text-white/40 text-sm font-light leading-relaxed max-w-xs mb-6">
              Arredamenti artigianali su misura per residenziale, commercio e ospitalità. Rovato (BS), dal 1975.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/peawooddesign"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/40 hover:border-gold-500 hover:text-gold-400 transition-all duration-300"
              >
                <TbBrandInstagram size={17} />
              </a>
              <a
                href="https://wa.me/393398947014"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/40 hover:border-gold-500 hover:text-gold-400 transition-all duration-300"
              >
                <TbBrandWhatsapp size={17} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-white/40 mb-5 font-sans">Navigazione</h4>
            <ul className="space-y-2.5">
              {pages.map((p) => (
                <li key={p.to}>
                  <Link to={p.to} className="text-sm text-white/50 hover:text-gold-400 font-light transition-colors duration-300">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-white/40 mb-5 font-sans">Contatti</h4>
            <address className="not-italic space-y-3">
              <p className="flex items-start gap-2 text-sm text-white/50 font-light">
                <TbMapPin size={15} className="text-gold-500 mt-0.5 shrink-0" />
                Via Europa 54C, 25038 Rovato (BS)
              </p>
              <a href="tel:+393398947014" className="flex items-center gap-2 text-sm text-white/50 hover:text-gold-400 font-light transition-colors duration-300">
                <TbPhone size={15} className="text-gold-500 shrink-0" />
                +39 339 894 7014
              </a>
              <a href="mailto:info@falegnameriapea.it" className="flex items-center gap-2 text-sm text-white/50 hover:text-gold-400 font-light transition-colors duration-300">
                <TbMail size={15} className="text-gold-500 shrink-0" />
                info@falegnameriapea.it
              </a>
            </address>
          </div>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-white/25 text-xs font-sans font-light">
          <p>&copy; {new Date().getFullYear()} Pea Wood Design Srl — P.IVA 04631080985 — Tutti i diritti riservati</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gold-400 transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-gold-400 transition-colors duration-300">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
