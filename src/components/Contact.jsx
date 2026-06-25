import { motion } from 'framer-motion';
import { Twitter, Heart, Send, Gift, MapPin } from 'lucide-react';

export default function Contact({ info }) {
  return (
    <section id="contact" className="py-24 md:py-32 bg-brand-cream relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-20">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-5xl md:text-6xl text-brand-charcoal leading-tight mb-10">
              Initiate the <br />
              <span className="italic text-brand-gold font-light">Dialogue.</span>
            </h2>
            <p className="text-brand-gray/80 text-lg leading-relaxed mb-16 max-w-md">
              Demonstrate your devotion. For tributes, private sessions, or bespoke content, use the official channels below.
            </p>
            
            <div className="space-y-8">
              {/* Twitter */}
              <a href={info.socialAndContact.twitter} target="_blank" rel="noreferrer" className="group flex items-center gap-6 text-brand-charcoal cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-brand-rose flex items-center justify-center group-hover:border-brand-gold transition-colors text-brand-gold">
                  <Twitter size={20} />
                </div>
                <span className="text-lg tracking-wide group-hover:text-brand-gold transition-colors">
                  @princessmariia8
                </span>
              </a>
              
              {/* LoyalFans */}
              <a href={info.socialAndContact.other.loyalfans} target="_blank" rel="noreferrer" className="group flex items-center gap-6 text-brand-charcoal cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-brand-rose flex items-center justify-center group-hover:border-brand-gold transition-colors text-brand-gold">
                  <Heart size={20} />
                </div>
                <span className="text-lg tracking-wide group-hover:text-brand-gold transition-colors">
                  LoyalFans
                </span>
              </a>

              {/* Telegram Group */}
              <a href={info.socialAndContact.other.telegramGroup} target="_blank" rel="noreferrer" className="group flex items-center gap-6 text-brand-charcoal cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-brand-rose flex items-center justify-center group-hover:border-brand-gold transition-colors text-brand-gold">
                  <Send size={20} />
                </div>
                <span className="text-lg tracking-wide group-hover:text-brand-gold transition-colors">
                  Telegram Group
                </span>
              </a>

              {/* Telegram User */}
              <a href={info.socialAndContact.other.telegramUser} target="_blank" rel="noreferrer" className="group flex items-center gap-6 text-brand-charcoal cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-brand-rose flex items-center justify-center group-hover:border-brand-gold transition-colors text-brand-gold">
                  <Send size={20} />
                </div>
                <span className="text-lg tracking-wide group-hover:text-brand-gold transition-colors">
                  Direct Telegram
                </span>
              </a>

              {/* Throne */}
              <a href={info.socialAndContact.other.throne} target="_blank" rel="noreferrer" className="group flex items-center gap-6 text-brand-charcoal cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-brand-rose flex items-center justify-center group-hover:border-brand-gold transition-colors text-brand-gold">
                  <Gift size={20} />
                </div>
                <span className="text-lg tracking-wide group-hover:text-brand-gold transition-colors">
                  Throne Wishlist
                </span>
              </a>
              
              <div className="flex items-center gap-6 text-brand-charcoal">
                <div className="w-12 h-12 rounded-full border border-brand-rose flex items-center justify-center text-brand-gold">
                  <MapPin size={20} />
                </div>
                <span className="text-lg tracking-wide text-brand-gray">
                  {info.personalInfo.location}
                </span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="bg-brand-white p-10 md:p-14 whisper-shadow border border-brand-gray-light/20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form className="space-y-12">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="flex flex-col relative group">
                  <label className="text-[10px] text-brand-gray uppercase tracking-[0.3em] absolute -top-5 left-0">Name or Alias</label>
                  <input type="text" className="w-full bg-transparent border-b border-brand-gray-light/50 py-3 text-brand-charcoal focus:outline-none focus:border-brand-gold transition-colors" placeholder="Your name" />
                </div>
                <div className="flex flex-col relative group">
                  <label className="text-[10px] text-brand-gray uppercase tracking-[0.3em] absolute -top-5 left-0">Email</label>
                  <input type="email" className="w-full bg-transparent border-b border-brand-gray-light/50 py-3 text-brand-charcoal focus:outline-none focus:border-brand-gold transition-colors" placeholder="you@email.com" />
                </div>
              </div>
              
              <div className="flex flex-col relative">
                <label className="text-[10px] text-brand-gray uppercase tracking-[0.3em] absolute -top-5 left-0">Type of Service</label>
                <select className="w-full bg-transparent border-b border-brand-gray-light/50 py-3 text-brand-charcoal focus:outline-none focus:border-brand-gold transition-colors appearance-none">
                  <option value="" disabled selected>Select an option</option>
                  <option>Tribute</option>
                  <option>Custom Content</option>
                  <option>Findom Session</option>
                </select>
              </div>
              
              <div className="flex flex-col relative">
                <label className="text-[10px] text-brand-gray uppercase tracking-[0.3em] absolute -top-5 left-0">Message</label>
                <textarea rows="4" className="w-full bg-transparent border-b border-brand-gray-light/50 py-3 text-brand-charcoal focus:outline-none focus:border-brand-gold transition-colors resize-none" placeholder="Demonstrate your devotion..."></textarea>
              </div>
              
              <button type="button" className="w-full py-5 bg-brand-charcoal text-brand-white text-xs uppercase tracking-[0.4em] hover:bg-brand-gold transition-colors duration-500 shadow-xl">
                Submit Inquiry
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
