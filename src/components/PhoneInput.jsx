const PREFIXES = [
  { dial: '+39',  code: 'IT', label: 'Italia' },
  { dial: '+41',  code: 'CH', label: 'Svizzera' },
  { dial: '+43',  code: 'AT', label: 'Austria' },
  { dial: '+32',  code: 'BE', label: 'Belgio' },
  { dial: '+33',  code: 'FR', label: 'Francia' },
  { dial: '+49',  code: 'DE', label: 'Germania' },
  { dial: '+44',  code: 'GB', label: 'Regno Unito' },
  { dial: '+31',  code: 'NL', label: 'Paesi Bassi' },
  { dial: '+351', code: 'PT', label: 'Portogallo' },
  { dial: '+34',  code: 'ES', label: 'Spagna' },
  { dial: '+48',  code: 'PL', label: 'Polonia' },
  { dial: '+40',  code: 'RO', label: 'Romania' },
  { dial: '+420', code: 'CZ', label: 'Rep. Ceca' },
  { dial: '+36',  code: 'HU', label: 'Ungheria' },
  { dial: '+7',   code: 'RU', label: 'Russia' },
  { dial: '+1',   code: 'US', label: 'USA / Canada' },
];

/**
 * PhoneInput — prefisso selezionabile + campo numero
 *
 * Props:
 *   prefix          string   valore corrente del prefisso (es. "+39")
 *   number          string   valore corrente del numero
 *   onChange        fn       (prefix, number) => void
 *   hasError        bool     mostra bordo rosso se true
 *   bg              string   "white" | "cream"  (bg del campo input)
 */
export default function PhoneInput({ prefix = '+39', number = '', onChange, hasError = false, bg = 'white' }) {
  const inputBg  = bg === 'cream' ? 'bg-cream'    : 'bg-white';
  const selectBg = bg === 'cream' ? 'bg-wood-100' : 'bg-wood-50';

  const handlePrefix = (e) => onChange(e.target.value, number);
  const handleNumber = (e) => onChange(prefix, e.target.value);

  return (
    <div className={`flex border transition-colors duration-300 focus-within:border-gold-500
      ${hasError ? 'border-red-400' : 'border-wood-200'}`}>

      {/* Prefisso */}
      <select
        value={prefix}
        onChange={handlePrefix}
        aria-label="Prefisso internazionale"
        className={`${selectBg} border-r border-wood-200 pl-3 pr-1 py-3.5 text-sm font-light
          text-wood-700 focus:outline-none appearance-none cursor-pointer shrink-0
          transition-colors duration-300`}
        style={{ minWidth: '90px' }}
      >
        {PREFIXES.map((p) => (
          <option key={p.dial} value={p.dial}>
            {p.code} {p.dial}
          </option>
        ))}
      </select>

      {/* Numero */}
      <input
        type="tel"
        value={number}
        onChange={handleNumber}
        placeholder="Numero di telefono"
        className={`flex-1 ${inputBg} px-4 py-3.5 text-sm font-light text-wood-900
          placeholder-wood-300 focus:outline-none min-w-0`}
      />
    </div>
  );
}
