import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';

export const TheStory = () => {
  return (
    <div className="pt-0">
      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center relative overflow-hidden px-8 md:px-16">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover opacity-40" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuALxaFMWtV_93Gp1QCFTGTu3Y7UR3olLqkpo9n8hP4BWIVRWCY_vWZBUXG7tI1nRn6xwef3xfhIj5MNxkAVc87T4ZhD3gopkkuqPQX7m1a35uYMCluwC_wSx1Csig4mHgyx8zxjK5IBrdlaLXe9P17IfWlSvhV0tCRn1K4jcBViCHxA01pOY8fq_T2YzLYg_jYwbvBXc5LRucDlZHdbnqMViARE9zc3GhtmWwF3iW2Ae1pSWLMEHjI-UHYV_AhpVSOLZGkSWI6yxUw"
            alt="Philosophy"
          />
          <div className="absolute inset-0 bg-linear-to-b from-obsidian/0 via-obsidian/40 to-obsidian" />
        </div>
        <div className="relative z-10 text-center max-w-4xl">
          <motion.span 
            initial={{ opacity: 0, letterSpacing: '0.2em' }}
            animate={{ opacity: 1, letterSpacing: '0.5em' }}
            transition={{ duration: 1.5 }}
            className="font-sans text-gold mb-6 block uppercase tracking-[0.5em] text-[10px]"
          >
            The Philosophy
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="font-serif text-6xl md:text-8xl text-on-surface mb-8"
          >
            Purity in Every Plate
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1 }}
            className="text-on-surface-variant max-w-2xl mx-auto italic text-lg md:text-xl font-light"
          >
            "We believe the best ingredients should speak for themselves, whispered through the lens of modern technique."
          </motion.p>
        </div>
      </section>

      {/* Narrative Section: Sourcing */}
      <Section className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="col-span-12 md:col-span-5 space-y-8">
            <h2 className="font-serif text-5xl text-on-surface">Earth to Essence</h2>
            <p className="text-on-surface-variant text-lg font-light leading-relaxed">
              Our journey begins long before the kitchen door opens. We partner with boutique family farms within a fifty-mile radius, ensuring that the morning dew is still on the produce when it reaches our station.
            </p>
            <div className="pt-8 border-t border-white/10">
              <div className="flex items-center gap-4 mb-4 text-gold">
                <span className="w-6 h-px bg-gold" />
                <span className="font-sans uppercase tracking-widest text-[10px]">REGENERATIVE PRACTICES</span>
              </div>
              <p className="text-on-surface-variant font-light">
                Every root, leaf, and bloom is selected for its seasonal peak and ecological impact.
              </p>
            </div>
          </div>
          <div className="col-span-12 md:col-span-7 relative">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 1 }}
              className="relative aspect-3/4 overflow-hidden rounded-sm shadow-2xl"
            >
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwOHfzpUWM_-O2ZKGrl_ODkeShe9cFECaGHPRcgSBps2umat_EaYh9oo-UVOglY3ceHOdRgHOEX0f9r98LCf2WYeT86QeSbhF2lpxkTJdB5izWRrYBdvGeZyTArWD7L7IHFfUoqPU4zrd42pvyltfIXMd_WAnTC6R9U5dGxXFqk1Bid41qrZzgLv6v5ZQTMuybeJFu2HGp_KrwONqq6gvneqhWOqpiPULb6VYPGonjS0k61wng9efd-cpWhOUHGpSGplMaJK1LVbI"
                alt="Ingredients"
              />
            </motion.div>
            <motion.div 
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute -bottom-12 -left-12 bg-surface-container p-8 border border-white/5 backdrop-blur-xl max-w-xs z-20"
            >
              <p className="font-serif italic text-gold text-xl">"Nature provides the art; we simply frame it."</p>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* The Craft */}
      <Section className="bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-sans text-gold tracking-[0.3em] uppercase text-[10px]">THE CRAFT</span>
            <h2 className="font-serif text-5xl text-on-surface mt-4">Precision & Passion</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-8 md:h-[800px]">
            <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-sm border border-white/5">
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA03mN3cLxiBaZoPfRARHs8I3lp913KAZFOS9S-WMkwg50sQPwc33XdgqL6GnvcQyhpqxFV0VSn1_rA5RETMPfX1yTj6-Pez7Mzl4BePX3NORFiMfyBDu0bMUUmQBNraeLMmZDNe7Pmds4YFtE8T25EzqV1XQug1WEJXA-5b6lPQaIKipfUXgVCBYyHYxMlyhMEJFr-K14MFHF6hcggIbJdRmUd8EkWp2OSIqMh0E3MFqPtk22gDAuk3OgUrKsKMx1MaHYSDz_h88U"
                alt="Chef Mastery"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-12">
                <h3 className="font-serif text-3xl text-white mb-2">Mastery of Technique</h3>
                <p className="text-on-surface-variant max-w-md font-light">Our culinary team explores the intersection of traditional fermentation and avant-garde preparation.</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-sm border border-white/5 group h-[300px] md:h-auto">
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuATfTBa1reAJpOx7KDPIxb_D3sRZgyLBLE6lp6f42jS__nYUTXS5vQEjfaxus9UjyclyyMxSNyK0EdipXEnVcK3M4iKvCgW41gp4joWSn88ygk37zfLdVC78ZUO3-Zj4NNJsyTCNBgExb5hSWCaZoXSMXFP7LyIv7-N70zI6FhlKRfqWU5owiYhUiBf1g85m-gDSYwEyK5ihdxlsqUyxAn4gnOks70ZXFkRrTzwDVF1O8R_qw-aK53dLiOew_e6gp8TSKpX5rM0Qhc"
                alt="Precision"
              />
            </div>
            <div className="relative overflow-hidden rounded-sm border border-white/5 group bg-surface-container flex flex-col justify-center p-8">
              <span className="font-sans text-gold mb-4 uppercase tracking-widest text-[10px]">THE SEASONAL CLOCK</span>
              <p className="text-on-surface italic font-serif text-lg leading-relaxed">"Our menu evolves with the lunar cycles and the shifting of the tides, ensuring every visit is a unique encounter with the present moment."</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Vision Section */}
      <Section className="relative py-32">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <h2 className="font-serif text-5xl text-on-surface">A Seat at Our Table</h2>
          <p className="text-on-surface-variant text-xl font-light leading-relaxed">
            L'ESSENCE is more than a restaurant; it is a sanctuary for the senses. We invite you to experience a narrative told through flavor, texture, and light.
          </p>
          <div className="pt-8">
            <Button size="lg" className="px-16">Begin the Journey</Button>
          </div>
        </div>
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-gold/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-terracotta/5 rounded-full blur-[150px] -z-10" />
      </Section>
    </div>
  );
};
