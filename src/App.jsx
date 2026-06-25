import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import TopBar  from './components/TopBar';
import Navbar  from './components/Navbar';
import Footer  from './components/Footer';
import Home    from './pages/Home';
import About   from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import Team         from './pages/Team';
import Candidature  from './pages/Candidature';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div className="overflow-x-hidden">
      <TopBar />
      <Navbar />
      <main className={isHome ? '' : 'pt-0'}>
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/chi-siamo"  element={<About />} />
          <Route path="/servizi"    element={<Services />} />
          <Route path="/portfolio"  element={<Portfolio />} />
          <Route path="/il-team"         element={<Team />} />
          <Route path="/lavora-con-noi" element={<Candidature />} />
          <Route path="/contatti"   element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout />
    </BrowserRouter>
  );
}
