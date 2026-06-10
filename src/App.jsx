import { useState, lazy, Suspense } from 'react';
import Cursor from './components/Cursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';

// Lazy-load below-fold sections
const Portfolio    = lazy(() => import('./components/Portfolio'));
const Services     = lazy(() => import('./components/Services'));
const About        = lazy(() => import('./components/About'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Pricing      = lazy(() => import('./components/Pricing'));
const Contact      = lazy(() => import('./components/Contact'));
const Footer       = lazy(() => import('./components/Footer'));

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Cursor />
      <Loader onComplete={() => setLoaded(true)} />
      {loaded && (
        <>
          <Navbar />
          <main>
            <Hero />
            <Ticker />
            <Suspense fallback={null}>
              <Portfolio />
              <Services />
              <About />
              <Testimonials />
              <Pricing />
              <Contact />
            </Suspense>
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </>
      )}
    </>
  );
}
