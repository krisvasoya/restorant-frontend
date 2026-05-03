import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';

interface MenuItemProps {
  title: string;
  description: string;
  price: string;
  image: string;
  isLarge?: boolean;
}

const MenuItem = ({ title, description, price, image, isLarge = false }: MenuItemProps) => (
  <motion.div 
    whileHover="hover"
    className={`group relative overflow-hidden bg-surface-container-lowest ${isLarge ? 'md:col-span-7 aspect-4/3' : 'md:col-span-5 aspect-3/4'}`}
  >
    <motion.img 
      variants={{ hover: { scale: 1.1, filter: 'grayscale(0%) brightness(100%)' } }}
      transition={{ duration: 1 }}
      className="w-full h-full object-cover opacity-60 grayscale transition-all" 
      src={image} 
      alt={title} 
    />
    <motion.div 
      variants={{ hover: { opacity: 1 } }}
      initial={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="absolute inset-0 p-12 flex flex-col justify-end bg-obsidian/60 backdrop-blur-md"
    >
      <motion.div
        variants={{ hover: { y: 0, opacity: 1 } }}
        initial={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h3 className="font-serif text-3xl text-gold mb-2">{title}</h3>
        <p className="text-on-surface-variant mb-6 max-w-md font-light">{description}</p>
        <span className="font-sans text-gold tracking-widest text-sm">{price}</span>
      </motion.div>
    </motion.div>
  </motion.div>
);

export const Menu = () => {
  return (
    <div className="pt-40">
      <header className="px-8 md:px-16 mb-32 max-w-7xl mx-auto text-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-sans text-gold uppercase tracking-[0.4em] block mb-4 text-[10px]"
        >
          The Culinary Gallery
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="font-serif text-6xl md:text-8xl text-on-surface mb-8"
        >
          A Symphony of Senses
        </motion.h1>
        <motion.div 
          initial={{ height: 0 }}
          animate={{ height: 96 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="w-px bg-linear-to-b from-gold to-transparent mx-auto" 
        />
      </header>

      {/* Les Entrées */}
      <Section className="max-w-7xl mx-auto py-0 mb-32">
        <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-4">
          <h2 className="font-serif text-4xl italic text-on-surface">Les Entrées</h2>
          <span className="font-sans text-on-surface-variant text-[10px] tracking-widest">01 / 03</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <MenuItem 
            isLarge
            title="Saint-Jacques au Safran"
            description="Diver scallops, hand-harvested, served with a cloud of Iranian saffron and delicate herb oil."
            price="34.00"
            image="/images/asparagus.png"
          />
          <MenuItem 
            title="Caviar d'Aquitaine"
            description="Imperial Ossetra caviar, crème fraîche pearls, and gold-dusted blinis."
            price="120.00"
            image="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800"
          />
          <MenuItem 
            title="Foie Gras de Luxe"
            description="Torchon of foie gras, marinated in 1996 Sauternes, served with spiced fig compote."
            price="42.00"
            image="/images/foie-gras.png"
          />
          <MenuItem 
            title="Asperges Impériales"
            description="White asparagus from the Loire Valley, hollandaise infusion, and black truffle pearls."
            price="31.00"
            image="/images/asparagus.png"
          />
          <MenuItem 
            title="Tartare de Bœuf"
            description="Hand-cut heritage beef, cured yolk, and black garlic emulsion."
            price="38.00"
            image="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800"
          />
          <MenuItem 
            title="Oignons en Croûte"
            description="Caramelized Roscoff onions, Comté 24-month foam, and crispy sourdough."
            price="26.00"
            image="https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=800"
          />
        </div>
      </Section>

      {/* Les Plats */}
      <Section className="max-w-7xl mx-auto py-0 mb-32">
        <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-4">
          <h2 className="font-serif text-4xl italic text-on-surface">Les Plats</h2>
          <span className="font-sans text-on-surface-variant text-[10px] tracking-widest">02 / 03</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <MenuItem 
            title="Bœuf de Prestige"
            description="A5 Wagyu beef, bone marrow crust, and a reduction of vintage Bordeaux."
            price="85.00"
            image="/images/duck.png"
          />
          <MenuItem 
            isLarge
            title="L'Atlantique Sauvage"
            description="Wild-caught salmon, emerald pea silk, and yuzu-infused butter."
            price="52.00"
            image="/images/lobster.png"
          />
          <MenuItem 
            title="Homard Bleu"
            description="Poached Brittany blue lobster, coral emulsion, and samphire bouquet."
            price="74.00"
            image="/images/lobster.png"
          />
          <MenuItem 
            title="Canard à l'Orange"
            description="Dry-aged duck breast, citrus gastrique, and caramelized endive."
            price="58.00"
            image="/images/duck.png"
          />
          <MenuItem 
            title="Agneau de Sisteron"
            description="Herb-crusted lamb loin, smoked eggplant, and wild thyme jus."
            price="64.00"
            image="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800"
          />
          <MenuItem 
            title="Risotto Noir"
            description="Vialone Nano rice, squid ink, gold leaf, and sea urchin butter."
            price="48.00"
            image="https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=800"
          />
        </div>
      </Section>

      {/* Featured Plating */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden mb-32">
        <img 
          className="absolute inset-0 w-full h-full object-cover opacity-40" 
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1600" 
          alt="Art of Plating"
        />
        <div className="relative z-10 text-center max-w-3xl px-8">
          <h2 className="font-serif text-5xl md:text-7xl text-gold italic mb-6">The Art of Plating</h2>
          <p className="text-on-surface text-lg md:text-xl font-light leading-relaxed mb-12">
            At L'ESSENCE, we believe that the first bite is taken with the eyes. Each dish is a canvas, meticulously constructed to honor the raw geometry of nature.
          </p>
          <div className="inline-flex items-center gap-6 group cursor-pointer">
            <div className="w-12 h-px bg-gold group-hover:w-24 transition-all duration-700" />
            <span className="font-sans text-gold tracking-widest text-xs uppercase">Discover Our Process</span>
          </div>
        </div>
      </section>

      {/* Les Desserts */}
      <Section className="max-w-7xl mx-auto py-0 mb-32">
        <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-4">
          <h2 className="font-serif text-4xl italic text-on-surface">Les Desserts</h2>
          <span className="font-sans text-on-surface-variant text-[10px] tracking-widest">03 / 03</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <MenuItem 
            title="Sphère d'Or"
            description="70% dark chocolate sphere, liquid gold caramel, and toasted hazelnut dust."
            price="22.00"
            image="/images/lemon.png"
          />
          <MenuItem 
            title="Cristal de Framboise"
            description="Wild raspberries, sugar glass, and white chocolate cloud."
            price="20.00"
            image="/images/souffle.png"
          />
          <MenuItem 
            title="Le Citron de Menton"
            description="Lemon confit, basil sorbet, and olive oil crumble."
            price="18.00"
            image="/images/lemon.png"
          />
          <MenuItem 
            title="Soufflé au Grand Marnier"
            description="Classic French soufflé, orange zest, and crème anglaise."
            price="24.00"
            image="/images/souffle.png"
          />
          <MenuItem 
            title="Mille-Feuille Vanille"
            description="Tahitian vanilla cream, caramelized pastry, and salted butter toffee."
            price="19.00"
            image="https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800"
          />
          <MenuItem 
            title="Poire Belle-Hélène"
            description="Poached Williams pear, dark chocolate flow, and almond brittle."
            price="21.00"
            image="https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=800"
          />
        </div>
      </Section>

      {/* CTA */}
      <Section className="text-center py-32 bg-surface-container-lowest">
        <h2 className="font-serif text-5xl text-on-surface mb-12">Experience Transcendence</h2>
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
          <Button variant="outline" size="lg">Full Wine List</Button>
          <Button size="lg">Secure a Table</Button>
        </div>
      </Section>
    </div>
  );
};
