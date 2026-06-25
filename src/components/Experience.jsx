import { motion } from 'framer-motion';

export default function Experience({ info }) {
  return (
    <section id="experience" className="py-24 md:py-32 bg-brand-cream relative">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div 
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-gold text-xs uppercase tracking-[0.4em] font-medium mb-6 block">
            Journey
          </span>
          <h2 className="font-serif text-5xl md:text-6xl text-brand-charcoal">
            Experience
          </h2>
        </motion.div>
        
        <div className="space-y-16">
          {info.experience.map((exp, index) => (
            <motion.div 
              key={index}
              className="flex flex-col md:flex-row gap-8 md:gap-16 relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              {/* Timeline dot and line */}
              <div className="hidden md:flex flex-col items-center mt-2">
                <div className="w-3 h-3 rounded-full bg-brand-gold ring-4 ring-brand-rose/50"></div>
                {index !== info.experience.length - 1 && (
                  <div className="w-px h-full bg-brand-gray-light/30 my-4"></div>
                )}
              </div>
              
              <div className="flex-1 pb-16 md:pb-0 border-b border-brand-gray-light/20 md:border-0">
                <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-4">
                  <h3 className="font-serif text-3xl text-brand-charcoal mb-2 md:mb-0">
                    {exp.role}
                  </h3>
                  <span className="text-brand-gold text-sm font-medium tracking-widest uppercase">
                    {exp.startDate} — {exp.endDate}
                  </span>
                </div>
                
                <h4 className="text-brand-gray font-medium tracking-wider text-sm mb-6 uppercase">
                  {exp.company}
                </h4>
                
                <ul className="space-y-4 mb-8">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start text-brand-gray/80 leading-relaxed">
                      <span className="text-brand-gold mr-3 mt-1.5 text-lg leading-none">•</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-3">
                  {exp.technologies.map((tech, idx) => (
                    <span key={idx} className="text-xs bg-brand-white border border-brand-gray-light/30 px-3 py-1 text-brand-gray rounded-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
