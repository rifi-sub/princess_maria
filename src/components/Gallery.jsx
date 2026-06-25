import { motion } from 'framer-motion';

export default function Gallery({ info }) {
  // Combine some assets for the gallery
  const allImages = [
    ...info.assets.feetCloseups,
    ...info.assets.lifestyleImages
  ].slice(0, 5); // Take up to 5 images for a nice grid

  return (
    <section id="gallery" className="py-24 md:py-32 bg-brand-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-gold text-xs uppercase tracking-[0.4em] font-medium mb-6 block">
            Aesthetics
          </span>
          <h2 className="font-serif text-5xl md:text-6xl text-brand-charcoal">
            The Collection
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 auto-rows-[200px] md:auto-rows-[300px]">
          {allImages.map((imgSrc, index) => {
            // Make the first image span 2 rows and columns for a masonry-like feel
            const isLarge = index === 0;
            return (
              <motion.div 
                key={index}
                className={`relative overflow-hidden rounded-3xl ${isLarge ? 'col-span-2 row-span-2' : 'col-span-1 row-span-1'}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <img 
                  src={imgSrc} 
                  alt="Gallery Asset" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-brand-charcoal/10 hover:bg-transparent transition-colors duration-500"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
