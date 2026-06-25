# Falegnameria Pea — Documentazione del Progetto Web

> **Nota importante:** Questo è un **mockup front-end** del sito istituzionale.  
> Non è ancora integrato con un CMS, le foto sono placeholder da Unsplash (non foto reali della falegnameria), e i form non inviano ancora email reali. Tutto il contenuto testuale e le informazioni di contatto sono però già reali e definitivi.

---

## Panoramica

Sito web istituzionale per **Pea Wood Design — Falegnameria Artigianale dal 1975**, con sede a Rovato (BS).  
Progetto costruito da zero con stack moderno, completamente responsive e con diverse animazioni interattive.

---

## Stack tecnologico

| Tecnologia | Versione | Ruolo |
|---|---|---|
| **React** | 18.2 | UI component-based |
| **Vite** | 5.1 | Build tool e dev server |
| **Tailwind CSS** | 3.4 | Styling utility-first |
| **React Router DOM** | 7.18 | Routing client-side SPA |
| **React Icons** | 5.0 | Libreria icone (subset Tabler Icons) |
| **Google Fonts** | — | Playfair Display, Lato, Cormorant Garamond |

---

## Struttura delle cartelle

```
Falegnameria Pea/
├── public/                   # Asset statici (favicon, immagini pubbliche)
├── src/
│   ├── components/           # Componenti riusabili in più pagine
│   │   ├── TopBar.jsx        # Barra superiore con contatti e orari
│   │   ├── Navbar.jsx        # Navigazione principale con hamburger mobile
│   │   ├── Footer.jsx        # Footer con link, contatti e social
│   │   ├── PhoneInput.jsx    # Input telefono con selezione prefisso internazionale
│   │   ├── Hero.jsx          # Hero sezione (usato da Home come componente interno)
│   │   ├── About.jsx         # Sezione chi siamo (componente inline Home)
│   │   ├── Services.jsx      # Sezione servizi (componente inline Home)
│   │   ├── Portfolio.jsx     # Griglia portfolio (componente inline Home)
│   │   ├── Testimonials.jsx  # Sezione recensioni clienti
│   │   └── Values.jsx        # Sezione valori aziendali
│   ├── pages/                # Pagine complete della SPA
│   │   ├── Home.jsx          # Homepage (hero + tutte le sezioni)
│   │   ├── About.jsx         # Chi siamo (storia, valori, certificazioni)
│   │   ├── Services.jsx      # Servizi offerti con descrizioni dettagliate
│   │   ├── Portfolio.jsx     # Galleria lavori con filtri per categoria
│   │   ├── Team.jsx          # Pagina del team aziendale
│   │   ├── Contact.jsx       # Contatti + mappa + form preventivo
│   │   └── Candidature.jsx   # Lavora con noi + form candidatura
│   ├── hooks/
│   │   ├── useInView.js      # Hook per animazioni scroll (IntersectionObserver)
│   │   └── useTilt.js        # Hook per effetto tilt 3D al mouse
│   ├── App.jsx               # Root: router, layout, ScrollToTop
│   ├── main.jsx              # Entry point React + ReactDOM
│   └── index.css             # Stili globali Tailwind + classi custom
├── index.html                # HTML entry con meta SEO e font Google
├── tailwind.config.js        # Config Tailwind con palette custom
├── vite.config.js            # Config Vite
└── .env.local                # Variabili ambiente (Google Maps API)
```

---

## Pagine e contenuto

### `/` — Home
La homepage è la pagina più ricca. È strutturata in sezioni verticali:

1. **Hero** — Fullscreen con immagine di sfondo, doppio gradiente (sinistra→destra e basso→alto), testo animato all'entrata con delay progressivi (`opacity-0 translate-y-6` → `opacity-100 translate-y-0`). Effetto di **parallax 3D con mouse tracking**: la posizione del cursore viene normalizzata tra -1 e +1 e applicata a elementi di sfondo che si spostano leggermente seguendo il mouse, dando profondità alla scena.

2. **Numeri** — 4 statistiche animate (50+ anni, clienti, progetti, ecc.) con counter che si incrementano quando entrano nel viewport.

3. **Servizi in anteprima** — Card dei principali servizi con link alla pagina Servizi.

4. **Portfolio in anteprima** — Griglia lavori con hover effect.

5. **Testimonianze** — Carousel di recensioni clienti.

6. **Valori** — 4 valori aziendali con icone e animazioni scroll.

7. **CTA finale** — Banner per contatti con bottone al form preventivo.

---

### `/chi-siamo` — Chi Siamo
- Hero con immagine fullscreen e titolo animato
- Storia dell'azienda dal 1975 con timeline
- Sezione valori e filosofia
- Certificazioni e riconoscimenti

---

### `/servizi` — Servizi
6 servizi principali, ognuno con:
- Immagine illustrativa (Unsplash placeholder)
- Titolo, descrizione lunga, lista di voci incluse
- Layout alternato (immagine sinistra/destra)

I servizi sono:
1. Progettazione e Design (render 3D, rilievi)
2. Lavorazione del Legno (CNC, massello, multistrato)
3. Verniciatura e Finitura (lacche, oli, vernici acqua)
4. Rilievi e Sopralluoghi
5. Posa in Opera
6. Assistenza Post-Vendita

---

### `/portfolio` — Portfolio
- Griglia lavori con filtri per categoria (Residenziale, Commerciale, Ospitalità, Uffici)
- Ogni card ha immagine, titolo, categoria e anno
- Hover con overlay e dettagli
- **Nota mockup:** Le immagini sono stock da Unsplash — devono essere sostituite con foto reali dei lavori Pea.

---

### `/il-team` — Il Team
- Presentazione dei membri del team con foto, ruolo e breve bio
- **Nota mockup:** Le foto dei collaboratori sono placeholder — da sostituire con foto reali.

---

### `/lavora-con-noi` — Candidature
- Sezione "Perché lavorare da noi" con 4 card animate
- Lista posizioni aperte
- Form di candidatura con: nome, email, telefono (con prefisso), posizione, messaggio e allegato CV
- **Nota:** Il form è visivamente completo ma non invia ancora dati — serve collegamento backend o servizio email (es. EmailJS, Resend, Formspree).

---

### `/contatti` — Contatti
- Hero con immagine
- Card con indirizzo, telefono, email, orari
- **Blocco Google Maps** (configurato tramite variabile ambiente `VITE_GOOGLE_MAPS_KEY`)
- **Blocco Recensioni Google** (tramite `VITE_GOOGLE_PLACE_ID`)
- Form preventivo con: nome, email, telefono, tipo progetto (dropdown con 10 categorie), messaggio
- **Nota:** Il form ha validazione front-end completa ma non invia ancora — da collegare a backend.

---

## Design System

### Palette colori (custom Tailwind)

```js
// tailwind.config.js
colors: {
  wood: {
    50:  '#FAF7F2',   // bianco caldo
    100: '#F5EFE3',
    200: '#E8D9BF',
    300: '#D4B896',
    400: '#C09670',
    500: '#A67450',   // legno medio
    600: '#8B5A38',
    700: '#6E4428',
    800: '#4F2F18',
    900: '#2C1A0A',
    950: '#1A0E05',   // quasi nero caldo (sfondo scuro)
  },
  gold: {
    300: '#E8C87A',
    400: '#D4A843',   // oro principale (accenti, label)
    500: '#C4933F',
    600: '#A67828',
    700: '#8B6318',
  },
  cream: '#F7F2EA',   // sfondo sezioni chiare
}
```

### Tipografia

| Font | Uso |
|---|---|
| **Playfair Display** | Titoli (`font-serif`) — elegante e serif classico |
| **Lato** | Corpo testo (`font-sans`) — leggibile e moderno |
| **Cormorant Garamond** | Accenti italics, sottotitoli raffinati |

---

## Animazioni e interattività

### Hook `useInView`
```js
// src/hooks/useInView.js
export function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect(); // si disconnette dopo il primo trigger
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isInView];
}
```
Usato in quasi tutte le sezioni per fare `fade-in + slide-up` degli elementi quando entrano nel viewport. L'observer si disconnette dopo il primo trigger (animazione one-shot).

---

### Hook `useTilt`
```js
// src/hooks/useTilt.js
export function useTilt(intensity = 8) {
  // ...
  const onMouseMove = useCallback((e) => {
    frameId.current = requestAnimationFrame(() => {
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg) scale3d(1.02,1.02,1.02)`;
    });
  }, [intensity]);
}
```
Applica un effetto di rotazione 3D CSS (`perspective + rotateX/Y`) alle card che lo usano, in sincronia col mouse tramite `requestAnimationFrame` per evitare jank. Al `mouseLeave` ripristina con transizione `cubic-bezier` fluida.

---

### Mouse tracking Hero (3D parallax)
L'hero della homepage traccia la posizione del mouse:
```js
const handleMouseMove = useCallback((e) => {
  const rect = heroRef.current.getBoundingClientRect();
  setMouse({
    x: ((e.clientX - rect.left) / rect.width) * 2 - 1,   // -1 → +1
    y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
  });
}, []);
```
Il valore normalizzato viene poi applicato via `transform: translate()` a strati dello sfondo con intensità diverse, creando una sensazione di profondità.

---

### Animazioni entrata Hero
Ogni elemento del testo nella Hero ha delay progressivi via Tailwind:
```jsx
className={`transition-all duration-1000 delay-500 ${
  loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
}`}
```
Lo stato `loaded` scatta dopo 80ms dal mount (`setTimeout`) per permettere al browser di renderizzare prima la scena.

---

## Routing

```jsx
// App.jsx
<BrowserRouter>
  <ScrollToTop />      {/* Scroll a top ad ogni cambio route */}
  <TopBar />           {/* Barra contatti (solo desktop) */}
  <Navbar />
  <Routes>
    <Route path="/"               element={<Home />} />
    <Route path="/chi-siamo"      element={<About />} />
    <Route path="/servizi"        element={<Services />} />
    <Route path="/portfolio"      element={<Portfolio />} />
    <Route path="/il-team"        element={<Team />} />
    <Route path="/lavora-con-noi" element={<Candidature />} />
    <Route path="/contatti"       element={<Contact />} />
  </Routes>
  <Footer />
</BrowserRouter>
```

`ScrollToTop` usa `useLocation` per rilevare il cambio di pathname e chiamare `window.scrollTo(0, 0)`.

---

## SEO (meta tag)

```html
<!-- index.html -->
<meta name="description"
  content="Pea Wood Design – Falegnameria artigianale dal 1975.
  Arredi su misura per residenziale, commercio e ospitalità. Rovato (BS)." />
<meta name="keywords"
  content="falegnameria, arredamenti su misura, cucine su misura,
  Rovato, Brescia, legno, artigianato" />
<title>Pea Wood Design | Falegnameria Artigianale dal 1975</title>
<html lang="it">
```

---

## Variabili ambiente

Il file `.env.local` (non committato su Git) contiene:

```env
# Google Maps / Places API
VITE_GOOGLE_MAPS_KEY=       # da ottenere su console.cloud.google.com
VITE_GOOGLE_PLACE_ID=       # Place ID dell'attività (ChIJ...)
```

Entrambe le variabili sono usate nella pagina Contatti per mostrare la mappa interattiva e le recensioni Google. **Attualmente vuote nel mockup.**

---

## Cosa manca (TODO prima del go-live)

| Cosa | Dettaglio |
|---|---|
| **Foto reali** | Tutte le immagini sono Unsplash placeholder. Servono foto del laboratorio, dei lavori finiti, del team e degli spazi Pea. |
| **CMS** | Non c'è un sistema di gestione contenuti. Per aggiornare testi, progetti portfolio o membri del team bisogna editare direttamente il codice JSX. Opzioni consigliate: Sanity, Contentful, o Directus. |
| **Backend form** | I form (preventivo e candidatura) hanno validazione front-end ma non inviano dati. Da collegare a un servizio email (EmailJS, Resend, Formspree) o a un endpoint custom. |
| **Google Maps API key** | La mappa e le recensioni Google nella pagina Contatti richiedono una chiave API attiva con Maps JavaScript API e Places API abilitate. |
| **Google Place ID** | Da recuperare cercando "Pea Wood Design Rovato" su Google e copiando il Place ID (inizia con `ChIJ...`). |
| **Dominio** | Da collegare il dominio `falegnameriapea.it` (o simile) al provider di hosting. |
| **Analytics** | Non è ancora integrato nessun sistema di analisi visite (Google Analytics, Plausible, ecc.). |

---

## Come avviare il progetto in locale

```bash
# Installare le dipendenze (se non già fatto)
npm install

# Avviare il dev server
npm run dev
# → http://localhost:5173

# Build per produzione
npm run build
# → output nella cartella /dist

# Preview della build
npm run preview
```

---

## Link del MockUp online (dominio gratuito)

E' disponibile anche sul web utilizzando questo link con dominio gratuito:

https://pea-wood-design.netlify.app/


---

*Documentazione del 25/06/2026*
