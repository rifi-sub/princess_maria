import { motion } from 'framer-motion';

export default function About({ info }) {
  return (
    <section id="about" className="py-24 md:py-32 bg-brand-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          <motion.div 
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-brand-gold text-xs uppercase tracking-[0.4em] font-medium mb-8 block">
              The Philosophy
            </span>
            <h2 className="font-serif text-5xl md:text-6xl text-brand-charcoal leading-tight mb-8">
              Refining <br /> the Essence.
            </h2>
            <div className="w-16 h-px bg-brand-gold/50 mb-12"></div>
            
            <div className="aspect-[3/4] overflow-hidden bg-brand-rose/20 relative z-10 p-4">
              <img 
                src={info.assets.aboutImages[0]} 
                alt="About" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
          
          <motion.div 
            className="lg:col-span-7 lg:pt-32"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-serif text-2xl md:text-3xl leading-relaxed text-brand-gray italic font-light mb-12">
              "My mission is for the devoted to demonstrate their loyalty through tribute, obedience, and unwavering service."
            </p>
            
            <div className="space-y-8 text-brand-gray/80 leading-relaxed text-lg">
              <p>
                {info.about.longDescription}
              </p>
              <p>
                <strong>Values:</strong> {info.about.values}
              </p>
              <p>
                <strong>Hobbies:</strong> {info.about.hobbies}
              </p>
            </div>
            
            <div className="mt-16 flex flex-wrap gap-4">
              {info.personalInfo.languages.map((lang, idx) => (
                <span key={idx} className="px-6 py-2 bg-brand-white border border-brand-rose text-brand-charcoal text-[11px] uppercase tracking-[0.2em] rounded-full">
                  {lang}
                </span>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
