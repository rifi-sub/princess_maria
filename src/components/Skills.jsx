import { motion } from 'framer-motion';

export default function Skills({ info }) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-gold text-xs uppercase tracking-[0.4em] font-medium mb-6 block">
            Expertise
          </span>
          <h2 className="font-serif text-5xl md:text-6xl text-brand-charcoal">
            Skills & Mastery
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-16">
          
          {/* Technical Skills */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
          >
            <h3 className="font-serif text-2xl text-brand-charcoal mb-8 pb-4 border-b border-brand-gold/20">
              Technical
            </h3>
            <div className="space-y-6">
              {info.skills.technical.map((skill, idx) => (
                <motion.div key={idx} variants={item} className="flex justify-between items-center group">
                  <span className="text-brand-gray group-hover:text-brand-charcoal transition-colors">
                    {skill.name}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-brand-gold">
                    {skill.level}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
          >
            <h3 className="font-serif text-2xl text-brand-charcoal mb-8 pb-4 border-b border-brand-gold/20">
              Soft Skills
            </h3>
            <div className="flex flex-wrap gap-3">
              {info.skills.softSkills.map((skill, idx) => (
                <motion.span 
                  key={idx} 
                  variants={item}
                  className="px-4 py-2 bg-brand-rose/10 border border-brand-rose text-brand-charcoal text-sm rounded-full"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Tools */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
          >
            <h3 className="font-serif text-2xl text-brand-charcoal mb-8 pb-4 border-b border-brand-gold/20">
              Platforms & Tools
            </h3>
            <div className="flex flex-wrap gap-3">
              {info.skills.tools.map((tool, idx) => (
                <motion.span 
                  key={idx} 
                  variants={item}
                  className="px-4 py-2 bg-brand-white whisper-shadow border border-brand-gray-light/20 text-brand-gray text-sm rounded-md"
                >
                  {tool}
                </motion.span>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
