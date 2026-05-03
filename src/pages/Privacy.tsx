import { Section } from '../components/ui/Section';
import { motion } from 'framer-motion';

export const Privacy = () => {
  return (
    <div className="pt-40 pb-40 bg-obsidian">
      <Section className="max-w-4xl mx-auto px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <span className="font-sans text-gold uppercase tracking-[0.4em] block mb-4 text-[10px]">Legal Mandate</span>
          <h1 className="font-serif text-5xl md:text-7xl text-on-surface italic">Privacy & Data Governance</h1>
        </motion.div>

        <div className="space-y-24 text-on-surface-variant font-light leading-relaxed text-lg">
          <section className="border-l border-gold/20 pl-12">
            <h3 className="text-on-surface font-serif text-2xl mb-6 italic">Information Collection</h3>
            <p className="max-w-2xl">
              At L'Essence, we collect only the necessary information to provide our bespoke culinary experiences. This includes reservation details, dietary preferences, and contact information used exclusively for your engagement with us.
            </p>
          </section>
          
          <section className="border-l border-gold/20 pl-12">
            <h3 className="text-on-surface font-serif text-2xl mb-6 italic">Data Protection</h3>
            <p className="max-w-2xl">
              Your data is secured within our private architecture. We employ state-of-the-art encryption to ensure that your personal details remain as exclusive as your experience at our table. We do not sell, trade, or otherwise transfer your information to outside parties.
            </p>
          </section>

          <section className="border-l border-gold/20 pl-12">
            <h3 className="text-on-surface font-serif text-2xl mb-6 italic">Cookies & Analytics</h3>
            <p className="max-w-2xl">
              Our digital presence uses minimal cookies designed to enhance site navigation and remember your language preferences. We do not engage in invasive tracking or third-party data brokerage.
            </p>
          </section>

          <section className="border-l border-gold/20 pl-12">
            <h3 className="text-on-surface font-serif text-2xl mb-6 italic">Contact Us</h3>
            <p className="max-w-2xl">
              For any inquiries regarding your data or to request its removal from our archives, please reach out to our legal concierge at <span className="text-gold">privacy@lessence.com</span>.
            </p>
          </section>
        </div>

        <div className="mt-32 pt-16 border-t border-white/5 text-center">
          <p className="font-sans text-[9px] text-white/30 uppercase tracking-[0.3em]">Last updated: September 2024</p>
        </div>
      </Section>
    </div>
  );
};
