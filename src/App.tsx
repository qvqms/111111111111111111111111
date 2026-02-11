import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Features from './sections/Features';
import Advantages from './sections/Advantages';
import Specs from './sections/Specs';
import Gallery from './sections/Gallery';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-[#f7f7f7]">
      <Navigation />
      
      <main>
        <section id="hero">
          <Hero />
        </section>
        
        <section id="about">
          <About />
        </section>
        
        <section id="features">
          <Features />
        </section>
        
        <section id="advantages">
          <Advantages />
        </section>
        
        <section id="specs">
          <Specs />
        </section>
        
        <section id="gallery">
          <Gallery />
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
