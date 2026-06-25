import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Experience from './components/Experience';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import infoData from '../info.json';

function App() {
  const [info, setInfo] = useState(infoData);

  return (
    <div className="font-sans min-h-screen">
      <Navbar info={info} />
      <main>
        <Hero info={info} />
        <About info={info} />
        <Services info={info} />
        <Experience info={info} />
        <Gallery info={info} />
        <Contact info={info} />
      </main>
      
      <footer className="bg-brand-white border-t border-brand-rose py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-serif text-xl text-brand-charcoal">
            {info.personalInfo.fullName}
          </div>
          <div className="text-brand-gray text-xs uppercase tracking-[0.3em] space-x-8">
            <a href="#" className="hover:text-brand-gold transition-colors">Privacy</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
