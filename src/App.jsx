import { useState } from 'react';
import Cursor from './components/Cursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Cursor />
      <Loader onComplete={() => setLoaded(true)} />
      {loaded && (
        <div style={{ opacity: 1 }}>
          <Navbar />
          <main>
            <Hero />
            <Ticker />
            <Portfolio />
            <Services />
            <About />
            <Testimonials />
            <Pricing />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
}
