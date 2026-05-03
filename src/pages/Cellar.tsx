import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { ArrowRight } from 'lucide-react';

export const Cellar = () => {
  return (
    <div className="pt-0">
      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover opacity-60" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCC-jWV1EJYA4DhPOZd1YCaalpKYc-7HqWNUyClZ9WlR3ustDLinbX40VwbNMDpx3HyVn4d9ofgwRcESB28NqEQESTQ6cRbl4vhRZPYIc2Y7dJcp3lOIMmoOIokrJH2wYJwYZpimSLh2lPru7iiJj_jKOkUArU6Z2gH39fmRpmEirmRYaIqWs-vq82FNlqcStheJVA7QDqArQs4mjPEUBbodYHDRn9jNc9v1rUD_WDWzXWdsz5_T8tE7Of69lvjAznYf0h79g7gnl4"
            alt="The Cellar"
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-obsidian/20 to-obsidian" />
        </div>
        <div className="relative z-10 text-center px-8 md:px-16">
          <motion.span 
            initial={{ opacity: 0, letterSpacing: '0.2em' }}
            animate={{ opacity: 1, letterSpacing: '0.4em' }}
            className="font-sans text-gold mb-6 block uppercase tracking-[0.4em] text-[10px]"
          >
            EXCLUSIVITY & CRAFTSMANSHIP
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="font-serif text-6xl md:text-8xl text-on-surface mb-8"
          >
            The Cellar
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="text-on-surface-variant max-w-2xl mx-auto text-lg md:text-xl font-light"
          >
            Deep beneath the foundations of L'ESSENCE lies a sanctuary for the world's most elusive spirits and vintages, curated with absolute precision.
          </motion.p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 md:px-16 space-y-48 pb-32">
        {/* Rare Vintages Section */}
        <Section className="px-0">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div className="max-w-2xl">
              <span className="font-sans text-gold tracking-[0.4em] text-[10px] uppercase block mb-4">ARCHIVAL COLLECTION</span>
              <h2 className="font-serif text-5xl md:text-7xl text-on-surface leading-tight">Rare Vintages & Silent Spirits</h2>
            </div>
            <div className="hidden md:block w-px h-24 bg-gold/20 mb-2 mx-12" />
            <p className="text-on-surface-variant max-w-sm text-right mb-2 font-light italic text-sm leading-relaxed">
              A curated anthology of time, captured in glass. From pre-phylloxera survivors to distilleries lost to history.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-8 group relative overflow-hidden h-[700px] bg-surface-container/30 border border-white/5 rounded-sm">
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrQGMBNN1S7QNXnoRZPPsvsb_Q2AhwEe-U9-kNhn9tuZQu-ZII6aa8kJk0ZZOOQYyOZbOoZCGhUgpYL-YIthLppXaAmzyKuFb_4RU-zhYISQ2qMeQEri1f6hrUNVgyjsdQd4Eg1xj_xMHCFr7HIhEtfnwWIJuZvroh9uBmziyV5ArMeyE_TM0Bl69TjkHA8IMYeEjGLJUVeKf_1_fjrS-eXJXVzyeycoyHu6CEJThTZ3LstSkzaMxqu9EkipcuumlUucqh6H_f4xM" 
                alt="Château Margaux" 
              />
              <div className="absolute inset-0 bg-linear-to-t from-obsidian via-obsidian/40 to-transparent flex flex-col justify-end p-8 md:p-16">
                <span className="font-sans text-gold mb-4 uppercase tracking-[0.3em] text-[10px]">PRESTIGE ACQUISITION</span>
                <h3 className="font-serif text-5xl text-on-surface mb-6">Château Margaux 1982</h3>
                <p className="text-on-surface-variant max-w-xl font-light leading-relaxed text-lg">
                  A vintage of legendary proportion. This particular bottle has been resting in our controlled subterranean sanctuary since its initial release, preserving its profound notes of graphite and cedar.
                </p>
              </div>
            </div>
            <div className="md:col-span-4 flex flex-col gap-8">
              <div className="flex-1 group relative overflow-hidden bg-surface-container/30 border border-white/5 p-10 flex flex-col justify-center rounded-sm">
                <img 
                  className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform duration-1000 grayscale" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfMhX2C5PvTEHfTI_0TRFkGTux9YGe0tTWczPV1WGxee-pU6cCBpRkXVE-3VDhe97JfkMkkb0Z3MKISnXqSxWxGVmT3cRhnN8S-bx807-Kp8RnyYuYwAgts6JwthcNxL197oChu_rfROC1jStMFv1hsnKSzPyIW4pPt_4hOMOzOvRUzg2OaEqilL3ICh-so1SL8DsLnoLUXhmdNMCcUsrUgXpaC0x3swhvvIoWcbljA1IjPnY8m-JWFAROB9QbXQP9shZsounn3Fo" 
                  alt="Vosne-Romanée" 
                />
                <div className="relative z-10">
                  <span className="font-sans text-gold uppercase tracking-[0.2em] text-[10px]">TERROIR STUDY</span>
                  <h3 className="text-4xl font-serif mt-6 text-on-surface">Vosne-Romanée</h3>
                  <p className="text-on-surface-variant mt-4 text-sm font-light leading-relaxed">The "Pearl of the Côte" represented through three distinct Premier Cru climates: Malconsorts, Suchots, and Cros Parantoux.</p>
                </div>
              </div>
              <div className="flex-1 group relative overflow-hidden bg-white/2 border border-white/5 p-10 flex flex-col justify-center rounded-sm">
                <div className="relative z-10">
                  <span className="font-sans text-gold uppercase tracking-[0.2em] text-[10px]">SILENT DISTILLERIES</span>
                  <h3 className="text-4xl font-serif mt-6 text-on-surface">Port Ellen</h3>
                  <p className="text-on-surface-variant mt-4 text-sm font-light leading-relaxed">Rare 12th Release from the legendary Islay distillery. Peat smoke, sea spray, and an echo of a lost era.</p>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* The Terroir Atlas */}
        <section className="py-24 border-y border-white/5 bg-white/1">
          <div className="max-w-5xl mx-auto px-8">
            <div className="text-center mb-20">
              <h2 className="font-serif text-4xl text-gold italic mb-4">The Terroir Atlas</h2>
              <div className="w-12 h-px bg-gold/30 mx-auto" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
              {[
                { type: 'Calcareous', region: 'Burgundy', desc: 'Ancient seabed limestone giving rise to precision, minerality, and ethereal aromatics.' },
                { type: 'Schist & Granite', region: 'Rhône', desc: 'Harsh, sun-baked slopes producing wines of immense structure, spice, and longevity.' },
                { type: 'Gravel & Clay', region: 'Bordeaux', desc: 'The perfect balance of drainage and heat retention for the noble Cabernet and Merlot.' }
              ].map((soil) => (
                <div key={soil.type} className="space-y-4">
                  <h4 className="font-serif text-2xl text-on-surface">{soil.type}</h4>
                  <span className="text-gold font-sans text-[10px] uppercase tracking-widest">{soil.region}</span>
                  <p className="text-on-surface-variant text-sm font-light leading-relaxed">{soil.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sommelier's Ledger */}
        <Section className="px-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
            <div className="sticky top-40">
              <span className="font-sans text-gold tracking-[0.4em] uppercase text-[10px]">THE SOMMELIER'S LEDGER</span>
              <h2 className="font-serif text-6xl text-on-surface mt-8 mb-12">Private<br/>Selections</h2>
              <p className="text-on-surface-variant text-lg font-light leading-relaxed mb-12 italic">
                "Our cellar is not merely storage; it is a library of liquid history. Each vintage is a specific chapter of a specific hill, under a specific sun."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-px bg-gold" />
                <span className="font-sans text-gold uppercase tracking-[0.2em] text-[10px]">Marcus Vane, Head Sommelier</span>
              </div>
            </div>
            
            <div className="space-y-32">
              {[
                { year: '1961', name: 'Petrus', region: 'Pomerol', note: 'A year of heat and intensity. The concentration of fruit remains unparalleled six decades later.' },
                { year: '1990', name: 'DRC', region: 'La Tâche', note: 'Exquisite silkiness and profound depth. The definitive expression of the La Tâche Monopole.' },
                { year: '2005', name: 'Krug', region: 'Clos du Mesnil', note: 'A single vineyard Blanc de Blancs of crystalline purity and immense energy.' },
                { year: '1945', name: 'Mouton Rothschild', region: 'Pauillac', note: 'The "Victory Vintage". A historical artifact of immense power and spice.' }
              ].map((wine, idx) => (
                <motion.div 
                  key={wine.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group"
                >
                  <span className="font-serif text-8xl text-gold/10 group-hover:text-gold/20 transition-colors duration-700 block -mb-10">{wine.year}</span>
                  <div className="relative pl-8 border-l border-gold/30">
                    <h3 className="font-serif text-3xl text-on-surface mb-2">{wine.name}</h3>
                    <span className="font-sans text-gold/60 text-[10px] uppercase tracking-widest block mb-4">{wine.region}</span>
                    <p className="text-on-surface-variant font-light leading-relaxed">{wine.note}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        {/* The Spirits Lab */}
        <Section className="py-40">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square bg-white/5 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Spirits" />
                </div>
                <div className="aspect-square bg-white/5 overflow-hidden mt-8">
                  <img src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Distillation" />
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2 space-y-8">
              <span className="font-sans text-gold uppercase tracking-[0.4em] text-[10px]">The Alchemy of Grain</span>
              <h2 className="font-serif text-5xl text-on-surface italic">The Spirits Lab</h2>
              <p className="text-on-surface-variant font-light text-lg leading-relaxed">
                Beyond the grape, we explore the architecture of grain and peat. Our collection includes over 400 single malts, including rare Japanese whiskies from the closed Karuizawa distillery and long-lost Islay expressions.
              </p>
              <div className="pt-8 grid grid-cols-2 gap-8 border-t border-white/5">
                <div>
                  <p className="font-serif text-2xl text-gold italic">400+</p>
                  <p className="font-sans text-[9px] uppercase tracking-widest text-on-surface-variant">Archival Whiskies</p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-gold italic">12</p>
                  <p className="font-sans text-[9px] uppercase tracking-widest text-on-surface-variant">Silent Distilleries</p>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Private Tastings */}
        <Section className="bg-surface-container/20 p-8 md:p-32 relative overflow-hidden rounded-sm border border-white/5">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none grayscale">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCC-jWV1EJYA4DhPOZd1YCaalpKYc-7HqWNUyClZ9WlR3ustDLinbX40VwbNMDpx3HyVn4d9ofgwRcESB28NqEQESTQ6cRbl4vhRZPYIc2Y7dJcp3lOIMmoOIokrJH2wYJwYZpimSLh2lPru7iiJj_jKOkUArU6Z2gH39fmRpmEirmRYaIqWs-vq82FNlqcStheJVA7QDqArQs4mjPEUBbodYHDRn9jNc9v1rUD_WDWzXWdsz5_T8tE7Of69lvjAznYf0h79g7gnl4" 
              className="w-full h-full object-cover"
              alt="Subterranean Sanctuary"
            />
          </div>
          <div className="relative z-10 max-w-3xl">
            <span className="font-sans text-gold tracking-[0.5em] uppercase text-[10px]">EXCLUSIVE ACCESS</span>
            <h2 className="font-serif text-5xl md:text-7xl text-on-surface mt-6 mb-10">Private Tastings</h2>
            <p className="text-on-surface-variant text-xl font-light leading-relaxed mb-16">
              We invite our most discerning guests to experience the sanctuary firsthand. Led by our sommelier team, private sessions are tailored to your personal palate and collection interests.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
              {[
                'Personalized Flight Selection',
                'Rare Library Release Access',
                'Chef’s Curated Pairing Menu',
                'Cellar Inventory Consultation'
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-4 text-on-surface font-light group">
                  <div className="w-6 h-px bg-gold/50 group-hover:w-10 transition-all duration-500" />
                  <span className="font-sans tracking-wide uppercase text-xs">{feature}</span>
                </div>
              ))}
            </div>
            <Button className="flex items-center gap-6" size="lg">
              Request a Private Viewing
              <ArrowRight size={18} />
            </Button>
          </div>
        </Section>
      </main>
    </div>
  );
};
