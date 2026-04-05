import Hero from './sections/Hero';
import About from './sections/About';
import Collection from './sections/Collection';
import CTA from './sections/CTA';

function App() {
  return (
    <main className="relative w-full bg-navy">
      {/* Texture Overlay */}
      <div className="texture-overlay" />
      
      {/* Sections */}
      <Hero />
      <About />
      <Collection />
      <CTA />
    </main>
  );
}

export default App;
