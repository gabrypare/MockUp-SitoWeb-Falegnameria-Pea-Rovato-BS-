import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';

const navLinks = [
  { label: 'Home',       to: '/' },
  { label: 'Chi Siamo',  to: '/chi-siamo' },
  { label: 'Il Team',    to: '/il-team' },
  { label: 'Servizi',    to: '/servizi' },
  { label: 'Portfolio',  to: '/portfolio' },
  { label: 'Contatti',   to: '/contatti' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen]         = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  const transparent = isHome && !isScrolled;

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
        transparent
          ? 'top-0 md:top-10 bg-wood-950/95 backdrop-blur-sm'
          : 'top-0 bg-wood-950 shadow-2xl border-b border-white/8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16 flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="flex flex-col group shrink-0">
          <span className="font-serif text-[1.65rem] font-bold text-white tracking-[0.18em] leading-none group-hover:text-gold-400 transition-colors duration-300">
            PEA
          </span>
          <span className="font-sans text-[8px] text-gold-400 tracking-[0.6em] uppercase leading-none mt-[3px]">
            wood design
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative text-[10.5px] tracking-[0.28em] uppercase font-light transition-all duration-300
                 after:absolute after:left-0 after:-bottom-1 after:h-px after:transition-all after:duration-300
                 ${isActive
                   ? 'text-gold-400 after:w-full after:bg-gold-400'
                   : 'text-white/75 hover:text-white after:w-0 after:bg-gold-400/60 hover:after:w-full'
                 }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/contatti"
            className="btn-gold text-[9.5px] py-2.5 px-6 ml-3 shrink-0 tracking-[0.22em]"
          >
            Preventivo Gratuito
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white/90 hover:text-gold-400 transition-colors duration-300 p-1"
          onClick={() => setIsOpen((o) => !o)}
          aria-label="Menu"
        >
          {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden bg-wood-950/98 backdrop-blur-md border-t border-white/5 transition-all duration-400 overflow-hidden ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="px-6 py-8 flex flex-col">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-[11px] tracking-[0.3em] uppercase font-light py-4 border-b border-white/8 transition-colors duration-300 ${
                  isActive ? 'text-gold-400' : 'text-white/65 hover:text-gold-400'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/contatti" className="btn-gold mt-7 text-center">
            Preventivo Gratuito
          </Link>
        </nav>
      </div>
    </header>
  );
}
