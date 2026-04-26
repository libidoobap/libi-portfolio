import Hero from './components/Hero';
import Marketing from './components/Marketing';
import Experience from './components/Experience';
import Book from './components/Book';
import About from './components/About';
import Downloads from './components/Downloads';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="w-full bg-cream min-h-screen text-dark selection:bg-terracotta selection:text-white">
      <Hero />
      <Marketing />
      <Experience />
      <Book />
      <About />
      <Downloads />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
