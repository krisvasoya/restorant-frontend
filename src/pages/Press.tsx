import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { Star, Download } from 'lucide-react';

export const Press = () => {
  return (
    <div className="pt-40">
      {/* Hero Section */}
      <header className="px-8 md:px-16 mb-32 max-w-7xl mx-auto text-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-sans text-gold uppercase tracking-[0.4em] block mb-4 text-[10px]"
        >
          Media & Press
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="font-serif text-6xl md:text-8xl text-on-surface mb-8"
        >
          Archiving Excellence
        </motion.h1>
        <p className="font-sans text-on-surface-variant max-w-2xl mx-auto text-lg font-light leading-relaxed">
          Official resources, brand guidelines, and press materials for the global media community. Our story is one of sensory exploration and architectural gastronomy.
        </p>
      </header>

      {/* In the News Bento Grid */}
      <Section className="max-w-7xl mx-auto px-8">
        <h2 className="font-serif text-4xl text-on-surface mb-16 border-b border-white/5 pb-8 italic">In the News</h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Main Michelin Quote */}
          <div className="md:col-span-8 glass-panel p-16 flex flex-col justify-between min-h-[500px] border border-white/5">
            <div className="flex items-center gap-6 mb-8">
              <span className="font-serif text-3xl tracking-[0.3em] text-on-surface uppercase">Michelin</span>
              <div className="flex text-gold gap-1">
                {[1, 2, 3].map((s) => <Star key={s} className="w-5 h-5 fill-current" />)}
              </div>
            </div>
            <blockquote className="font-serif text-3xl md:text-5xl text-on-surface leading-tight italic">
              "L'Essence isn't just a restaurant; it's a profound architectural study in flavor. Every plate is a masterclass in quiet luxury."
            </blockquote>
            <button className="font-sans text-[10px] text-gold uppercase tracking-[0.3em] mt-12 hover:tracking-[0.4em] transition-all text-left">Read the full review</button>
          </div>

          {/* Side Quotes */}
          <div className="md:col-span-4 flex flex-col gap-8">
            <div className="glass-panel p-10 flex-1 border border-white/5">
              <span className="font-serif text-xl tracking-widest text-on-surface block mb-4 uppercase">Vogue</span>
              <p className="text-on-surface-variant font-light italic leading-relaxed">
                "The intersection of high fashion and haute cuisine has found its new sanctuary."
              </p>
            </div>
            <div className="glass-panel p-10 flex-1 border border-white/5">
              <span className="font-serif text-xl tracking-widest text-on-surface block mb-4 uppercase">Monocle</span>
              <p className="text-on-surface-variant font-light italic leading-relaxed">
                "An uncompromising vision of modern hospitality. Masterful execution."
              </p>
            </div>
          </div>

          {/* Publication Links */}
          {['Forbes', 'Eater', 'Travel + Leisure', 'Wallpaper*'].map((pub) => (
            <div key={pub} className="col-span-6 md:col-span-3 glass-panel p-10 flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity border border-white/5 cursor-pointer">
              <span className="font-serif tracking-[0.2em] uppercase text-xs text-on-surface">{pub}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Media Assets */}
      <Section className="max-w-7xl mx-auto py-32 px-8">
        <h2 className="font-serif text-4xl text-on-surface mb-16 border-b border-white/5 pb-8 italic">Media Assets</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { category: 'Photography', title: 'Interior & Culinary', size: '420MB', img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800' },
            { category: 'Identity', title: 'Logo & Guidelines', size: '45MB', img: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&q=80&w=800' },
            { category: 'EPK', title: 'Press Kit 2024', size: '12MB', img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800' }
          ].map((asset, idx) => (
            <div key={idx} className="group relative aspect-3/4 overflow-hidden border border-white/5">
              <img src={asset.img} className="w-full h-full object-cover transition-transform duration-2000 group-hover:scale-110 brightness-50" alt={asset.title} />
              <div className="absolute inset-0 bg-linear-to-t from-obsidian via-transparent to-transparent flex flex-col justify-end p-10">
                <span className="font-sans text-gold text-[10px] mb-2 uppercase tracking-widest">{asset.category}</span>
                <h3 className="font-serif text-2xl text-on-surface mb-6">{asset.title}</h3>
                <button className="flex items-center gap-3 font-sans text-[10px] text-white/60 hover:text-gold transition-colors uppercase tracking-[0.2em]">
                  Download Bundle ({asset.size})
                  <Download className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Press Contact Form */}
      <Section className="max-w-3xl mx-auto py-32 px-8">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl text-on-surface mb-6 italic">Press Inquiries</h2>
          <p className="text-on-surface-variant font-light leading-relaxed">
            For interview requests, filming permissions, or collaborative opportunities, please contact our global communications team.
          </p>
        </div>
        <form className="space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex flex-col border-b border-white/10 focus-within:border-gold transition-colors">
              <label className="font-sans text-[9px] uppercase tracking-widest text-gold mb-2">Full Name</label>
              <input type="text" className="bg-transparent py-4 text-on-surface font-light outline-none" />
            </div>
            <div className="flex flex-col border-b border-white/10 focus-within:border-gold transition-colors">
              <label className="font-sans text-[9px] uppercase tracking-widest text-gold mb-2">Publication</label>
              <input type="text" className="bg-transparent py-4 text-on-surface font-light outline-none" />
            </div>
          </div>
          <div className="flex flex-col border-b border-white/10 focus-within:border-gold transition-colors">
            <label className="font-sans text-[9px] uppercase tracking-widest text-gold mb-2">Message</label>
            <textarea rows={4} className="bg-transparent py-4 text-on-surface font-light outline-none resize-none" />
          </div>
          <div className="flex justify-center">
            <button className="font-sans text-[11px] uppercase tracking-[0.4em] text-gold border border-gold/30 px-16 py-5 hover:bg-gold hover:text-obsidian transition-all duration-700">Send Inquiry</button>
          </div>
        </form>
      </Section>
    </div>
  );
};
