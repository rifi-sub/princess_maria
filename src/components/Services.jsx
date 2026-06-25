import { motion } from 'framer-motion';
import { Diamond, Crown, Heart, Sparkles } from 'lucide-react';

export default function Services({ info }) {
  const icons = [Crown, Diamond, Heart, Sparkles];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="services" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-rose/10 -z-10 skew-x-12 translate-x-20"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          className="text-center mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-gold text-xs uppercase tracking-[0.4em] font-medium mb-6 block">
            Capabilities
          </span>
          <h2 className="font-serif text-5xl md:text-6xl text-brand-charcoal">
            Strategic Offerings
          </h2>
        </motion.div>
        
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {info.services.map((service, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div 
                key={index}
                variants={item}
                className="group bg-brand-white p-10 whisper-shadow border border-brand-gray-light/20 transition-all duration-700 hover:-translate-y-4 hover:shadow-xl relative overflow-hidden flex flex-col h-full"
              >
                <div className="w-14 h-14 bg-brand-rose/30 rounded-full flex items-center justify-center mb-8 group-hover:bg-brand-gold/20 transition-colors duration-500 text-brand-gold">
                  <Icon strokeWidth={1.5} size={24} />
                </div>
                
                <h3 className="font-serif text-2xl mb-6 text-brand-charcoal group-hover:text-brand-gold transition-colors duration-300">
                  {service.name}
                </h3>
                
                <p className="text-brand-gray/80 leading-relaxed text-sm mb-8 flex-grow">
                  {service.description}
                </p>
                
                <div className="mt-auto pt-6 border-t border-brand-gray-light/20 flex justify-between items-center text-xs text-brand-gray font-medium tracking-wide">
                  <span>MODEL</span>
                  <span>{service.pricingModel}</span>
                </div>
                
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-brand-gold group-hover:w-full transition-all duration-700"></div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
