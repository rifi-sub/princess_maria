import { motion } from 'framer-motion';

export default function Hero({ info }) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <div className="absolute top-20 left-10 w-64 h-64 bg-brand-rose/30 rounded-full blur-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          className="order-2 lg:order-1"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-medium mb-6 block">
            {info.personalInfo.professionalTitle}
          </span>
          
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tight mb-8 text-brand-charcoal">
            Commanding <br />
            <span className="italic font-light text-brand-gold">Devotion.</span><br />
            Quiet Power.
          </h1>
          
          <p className="text-brand-gray text-lg md:text-xl max-w-lg leading-relaxed mb-12">
            {info.about.shortDescription}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <a 
              href="#services" 
              className="px-10 py-5 bg-brand-charcoal text-brand-white text-xs uppercase tracking-[0.2em] text-center hover:bg-brand-gold transition-colors duration-500 shadow-lg"
            >
              View Services
            </a>
            <a 
              href="#contact" 
              className="px-10 py-5 border border-brand-gold/30 text-brand-charcoal text-xs uppercase tracking-[0.2em] text-center hover:bg-brand-rose transition-colors duration-500"
            >
              Contact Me
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          className="order-1 lg:order-2 relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="aspect-[4/5] overflow-hidden rounded-t-[200px] border-8 border-brand-white whisper-shadow relative z-10">
            <img 
              src={info.assets.heroImages[0]} 
              alt={info.personalInfo.fullName} 
              className="w-full h-full object-cover object-center scale-105 hover:scale-100 transition-transform duration-1000"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 w-48 h-48 border border-brand-gold/30 rounded-full -z-10 animate-[pulse_4s_ease-in-out_infinite]"></div>
        </motion.div>
      </div>
    </section>
  );
}
