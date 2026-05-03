import { motion, useScroll, useTransform } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';

export const Home = () => {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-uLwNQdF0iscyCFBRqhbiW7dYCtU4x6Z1ua84dlHgFXdk1MAgKYYLGG4V3LmBDCw6x3P5BXRfppusV--3gH6fO6b5f6DuHEKsxSosylR8X9gRtTdhH_bxgC0JTEIwU-xAqbNYh0aB05X_dZzIA2q9BitzUgOwAelryS8MIN0q_a5jKQ3TmbxQOHOCfiwxstonqOHjsgzlzZbMETHymaDtyfv6iVEDruUIUpAYoGAqvAodhhdPIzSkect7fQgGOa303IiEy122TIM"
            alt="Luxury atmosphere"
          />
          <div className="absolute inset-0 bg-linear-to-b from-obsidian/40 via-obsidian/60 to-obsidian" />
        </motion.div>

        <div className="relative z-10 text-center px-8">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="font-sans text-gold mb-6 tracking-[0.5em] uppercase opacity-80 text-xs"
          >
            A Symphony of Senses
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="font-serif text-[clamp(4rem,10vw,8rem)] leading-tight text-on-surface mb-12 tracking-tighter"
          >
            L'ESSENCE
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1 }}
            className="font-sans text-on-surface-variant max-w-2xl mx-auto mb-16 italic text-lg md:text-xl font-light"
          >
            Where the temporal meets the sublime. An invitation to experience the art of culinary stillness in the heart of the city.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="flex flex-col items-center gap-24"
          >
            <Button variant="outline" size="lg">
              Begin the Journey
            </Button>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center gap-4 opacity-40"
            >
              <span className="font-sans text-[10px] tracking-[0.4em] uppercase">Scroll to Explore</span>
              <div className="w-px h-16 bg-linear-to-b from-gold to-transparent" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <Section className="bg-obsidian overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-5">
            <span className="font-sans text-gold/60 mb-4 block tracking-widest text-[10px] uppercase">THE PHILOSOPHY</span>
            <h2 className="text-5xl md:text-6xl text-on-surface mb-8 leading-tight font-serif">
              Plating the <br/>Inexpressible.
            </h2>
            <p className="text-on-surface-variant mb-8 text-lg font-light leading-relaxed">
              Every ingredient is selected for its soul. We partner with local foragers and artisanal producers to bring you flavors that exist only in a specific moment of time.
            </p>
            <div className="h-px w-24 bg-gold mb-8" />
            <p className="text-on-surface italic font-serif text-xl">
              "Gastronomy is the silent language of the heart."
            </p>
          </div>
          <div className="md:col-span-7 relative h-[500px] md:h-[700px]">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 rounded-sm overflow-hidden"
            >
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuArAknmDNMu-jfuW3Cpop7ezkt9BS4YpdHGYad-MupgJ7C4GUn7IWAJkNioZD2WbFPrq9fEIRlVnUUNYbzbRGt2jDpftDV-gE3ZwN9laNLjldR0UhjwIJWpdYUkv1m3kzFm0pENFdenEcRPJ40IRaymmfZz95VfCWaBfvJhVdzRHfHyY301-1cI9UeItVDIZKXg1dEDkWUeAhDcb8pJ1O_KFOhxh-FyniBR3f-vq_4DJ0F733UmAScFTxK8UhrWY3RyNtlzv5cLQmg" 
                alt="Minimalist Dish"
              />
            </motion.div>
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute -bottom-8 -left-8 md:-bottom-12 md:-left-12 z-10 bg-surface-container p-8 md:p-12 max-w-sm border border-white/5 backdrop-blur-md shadow-2xl"
            >
              <h3 className="font-serif text-gold mb-4 text-2xl md:text-3xl">Le Moment</h3>
              <p className="text-on-surface-variant text-sm md:text-base font-light leading-relaxed">
                A sensory exploration of texture and temperature. Our signature dish evolves weekly based on the lunar cycle and seasonal bounty.
              </p>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Featured Menu Bento */}
      <Section className="bg-surface-container-lowest">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl text-on-surface mb-4 font-serif">Curated Selections</h2>
          <div className="w-12 h-px bg-gold mx-auto" />
        </div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 group relative overflow-hidden h-[400px]">
            <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3RvxVMmD6ZvOfGR0GH2zYMuwWRtvBs8tuu6WZH9uDqWzSXn720hoLadDoUOPpvOh65bnPvZ2JnZ4QBskJlXqW6tFo1Tb7ymQn5iOrFddglMBhfF7TQzyNJ6yXdmOzijxoqnT_mR75HezQA1hdd55iueHGbamm7IAcdbmBFO0EtLAlAeavVtljUDoHwCB0hsVz_yDFAU1m7S_rE4zuLETFe8DXraWTWZxtwfUpzWvZafLjcnCXGpip8Hmus0_8WtJU5GVx9vdHYYM" alt="Alchemy" />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
              <span className="font-sans text-gold text-[10px] mb-2 tracking-widest uppercase">ALCHEMY</span>
              <h3 className="font-serif text-white text-3xl">The Botanist's Ritual</h3>
            </div>
          </div>
          
          <div className="group relative overflow-hidden h-[400px]">
            <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAITNH1GJYzqAmTLtWiCOcsgTvCBDTDt89PJVDdYpn_xOjKUAyMf3wV9cEQlRVw92YKfuyaeevc9US8KXn_3KpkbTAVQfNu5YkTrc-SfV49WPWEObcFCVc_H-B4MbGpmKh26BKW5Hpcy4qLBZEm9HM_iJUE1NNYTKLrPxBWIh2RkYUcAooSCbPRt_6R9iOMqqCdpIhI_UCF0k7RJTucvbzOKeJPRHrzVHPJBhxURTbO_hT4mvqWr9BH7klElOGFacH6ScmQ6oDcrRg" alt="Cellar" />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
              <span className="font-sans text-gold text-[10px] mb-2 tracking-widest uppercase">CELLAR</span>
              <h3 className="font-serif text-white text-3xl">Rare Vintages</h3>
            </div>
          </div>

          <div className="group relative overflow-hidden h-[400px]">
            <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwCG4TYNxUxokZzVcejgwCxsyt8DNDjH2QEzwEyKW52XBXTgUsbZu7NzllNPag5uZ2ed6FETtolAmwAMLGU6JuYENzsBKi_DmvTAM4SDKNl0niupOlttJSTB-6Jhh1GAl8z_qL7xTHt-Mow3YHITy_Z5-EsV5hWhUOnphB9yIOM7SaFM1LbrzS0nUs7r6jPtGERVl2HzAL2ZzaPsqSgn9Ag82tdM_EHQvh7_sXZ9NYD9lA2Cuw3R645nidhQbrlmyABqYYWLuWvkQ" alt="Craft" />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
              <span className="font-sans text-gold text-[10px] mb-2 tracking-widest uppercase">CRAFT</span>
              <h3 className="font-serif text-white text-3xl">The Atelier</h3>
            </div>
          </div>

          <div className="md:col-span-2 group relative overflow-hidden h-[400px]">
            <div className="absolute inset-0 bg-surface-container border border-white/5 flex flex-col items-center justify-center p-16 text-center">
              <span className="text-gold text-4xl mb-6">✦</span>
              <h3 className="font-serif text-on-surface text-3xl mb-4">The Omisake Journey</h3>
              <p className="text-on-surface-variant max-w-md font-light">
                An eleven-course narrative designed to challenge your perception of taste, texture, and time. Reservations required four weeks in advance.
              </p>
              <Button variant="ghost" className="mt-8 border-b border-gold rounded-none pb-1 h-auto">View Full Menu</Button>
            </div>
          </div>
        </div>
      </Section>

      {/* Reservation CTA */}
      <Section className="flex flex-col items-center text-center py-32 bg-obsidian">
        <h2 className="text-5xl md:text-6xl text-on-surface mb-8 font-serif">Secure Your Table</h2>
        <p className="text-on-surface-variant max-w-xl mb-12 text-lg font-light">
          Experience L'Essence. We invite you to lose yourself in an evening of quiet luxury and unparalleled gastronomy.
        </p>
        <div className="flex flex-col md:flex-row gap-8 w-full max-w-2xl mb-16">
          <div className="flex-1 border-b border-gold/40 py-4 focus-within:border-gold transition-colors">
            <input className="bg-transparent border-none w-full text-center font-sans tracking-[0.3em] uppercase text-xs placeholder:text-white/20 focus:ring-0 outline-none" placeholder="GUESTS" type="text" />
          </div>
          <div className="flex-1 border-b border-gold/40 py-4 focus-within:border-gold transition-colors">
            <input className="bg-transparent border-none w-full text-center font-sans tracking-[0.3em] uppercase text-xs placeholder:text-white/20 focus:ring-0 outline-none" placeholder="DATE" type="text" />
          </div>
        </div>
        <Button size="lg" className="px-20 py-8">Request Reservation</Button>
      </Section>
    </div>
  );
};
