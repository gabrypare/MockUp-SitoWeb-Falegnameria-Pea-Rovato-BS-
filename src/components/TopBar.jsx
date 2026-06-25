import { TbPhone, TbMail, TbMapPin, TbClock } from 'react-icons/tb';

export default function TopBar() {
  return (
    <div className="bg-wood-950 border-b border-white/[0.06] hidden md:block"
      style={{ background: 'linear-gradient(90deg,#1A0E05 0%,#200f04 50%,#1A0E05 100%)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-16 h-10 flex items-center justify-between">
        <div className="flex items-center gap-7">
          <a
            href="tel:+393398947014"
            className="flex items-center gap-2 text-white/45 hover:text-gold-400 text-[11px] font-light tracking-wide transition-colors duration-300"
          >
            <TbPhone size={11} className="text-gold-500/60" />
            +39 339 894 7014
          </a>
          <a
            href="mailto:info@falegnameriapea.it"
            className="flex items-center gap-2 text-white/45 hover:text-gold-400 text-[11px] font-light tracking-wide transition-colors duration-300"
          >
            <TbMail size={11} className="text-gold-500/60" />
            info@falegnameriapea.it
          </a>
        </div>
        <div className="flex items-center gap-7">
          <span className="flex items-center gap-2 text-white/30 text-[11px] font-light tracking-wide">
            <TbClock size={11} className="text-gold-500/40" />
            Lun – Ven 8:00–17:30 &nbsp;·&nbsp; Sab 8:00–12:00
          </span>
          <span className="flex items-center gap-2 text-white/30 text-[11px] font-light tracking-wide">
            <TbMapPin size={11} className="text-gold-500/40" />
            Via Europa 54C, Rovato (BS)
          </span>
        </div>
      </div>
    </div>
  );
}
