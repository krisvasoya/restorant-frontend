import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';

export const Experience = () => {
  return (
    <div className="pt-32">
      {/* Hero Header */}
      <header className="px-8 md:px-16 mb-24 text-center max-w-7xl mx-auto">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="font-sans text-gold mb-4 block uppercase tracking-widest text-[10px]"
        >
          A Curation of Moments
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="font-serif text-6xl md:text-8xl mb-6 text-on-surface"
        >
          The Experience
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="max-w-2xl mx-auto text-on-surface-variant text-lg md:text-xl font-light"
        >
          Where culinary precision meets architectural serenity. Witness the dialogue between plate and space in our quiet luxury sanctuary.
        </motion.p>
      </header>

      {/* Staggered Gallery Grid */}
      <section className="max-w-7xl mx-auto px-8 md:px-16 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Large Feature: Interior */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="col-span-12 md:col-span-8 group relative overflow-hidden h-[600px] bg-surface-container rounded-sm"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwmj71HMbBTBwFbfuo7qQpA45GS9oMGtkwoSTt-v56KuikWkUT9HbY9b3kLmjpqTdwbgZSjF59utx0RkS8OZbRrFE7XxNnIl-8dka1BGt-ZkV01uP6p0L1TUQHVVfbUsgnQdxy4TUd2oHUYKcIEA9RzifwvDUyiI9N1S_xf5YHZWoyn14-tQwhb-jSdsBoCEkvG6OYsJizYOHCf4Ddc42GVUvgu1oxe6Uuk0l8VqYRM8BYhw8-TjY9ujbDhqmlz7S8I_IPUV1hil8" 
              alt="The Sanctuary" 
            />
            <div className="absolute inset-0 bg-linear-to-t from-obsidian via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-10 left-10">
              <h3 className="font-serif text-3xl text-white mb-2">The Sanctuary</h3>
              <p className="font-sans text-gold tracking-widest text-[10px] uppercase">Atmospheric Interior</p>
            </div>
          </motion.div>

          {/* Vertical Detail: Plating */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="col-span-12 md:col-span-4 group relative overflow-hidden h-[600px] bg-surface-container rounded-sm"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTafyjBVWOLWhH3Dj05VNf-I2IiIKcuSqMuH1UvODvLP6NsTjvMlEhC39TlUjMEeGP6occxf3T7Acdm4orzNYS6zXL90Sz1SBJUPS3yAitkgbalx3mEm9vsz2g7eWa9exArrG0v8hw86eEe0Ibl7BloLXNJyOb1O8InfJY0IGatjRb5cvf7EBU8x9LYIUqNlj-N6m1OHVJy_4N70OPr_hPY_I4t7apQDNKpBHD--DIlyVgLSZGgc3Eu1iA_6n3t3s4Q_XINUVaUEE" 
              alt="Culinary Art" 
            />
            <div className="absolute inset-0 bg-neutral-950/20" />
            <div className="absolute bottom-10 left-10">
              <span className="font-sans text-white text-[10px] tracking-widest uppercase">Culinary Art</span>
            </div>
          </motion.div>

          {/* Small Grid Items */}
          <div className="col-span-12 md:col-span-4 group relative overflow-hidden h-[400px] bg-surface-container rounded-sm">
            <img className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfa9y6hvqTc6pCQF8R5QuXJQgQUF8qkDnzLiJVKSAewI0uwjBVN9wDcHe9dKli1hUeYSTJj5d-n1nwjIJ9b7OVFuQEnycPE_fx7XdI2hbMTbNqFWxhyKvfNgQyo7cWO_xPG4HYMCZAbhvCSVC03Y3UxK-zCv21vTavoBbdCRYgesb23m5VaqXarfLPjZw5uEc27BexpttCUCAVUpnDtrjkxQzkzJIHpMJCOmvuvMM1d2SJd2-mUJPg78MGsTtPKUMaRzTqksoTcSE" alt="Detail 1" />
          </div>
          <div className="col-span-12 md:col-span-4 group relative overflow-hidden h-[400px] bg-surface-container rounded-sm md:-mt-20">
            <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbkc3neTgNP6k2wZM_sYkXxDFqw-4GxnL4ZHHfSdmQnFYZU2kfcQNOPzVIaCJxjf3RZAZVfeS4DPB6nFYrCr9wGH9G7_GMkbJ4wh8g6xgkWRRPwdvJuCv-lHC_UrxaMbEdUbrFvSSsb9pMvG7FDYhflD18-m6bz78sNLR0_V0Jv2-fOZhWclmfAiuujwy3pjAMV5FLK1eBlrvwCWIISuFJgwWJiMSBA5FyqkqcDkOGV9at9N7f_vNdA94NNZuO_U7j1eoUPEnPCPE" alt="Detail 2" />
          </div>
          <div className="col-span-12 md:col-span-4 group relative overflow-hidden h-[400px] bg-surface-container rounded-sm">
            <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIMf5CYtMK3EXU4lSBadXqnExihIOKPBLGyqpLplQp4RMDCEtd9F83sAW3QX2CUZROcQkJMpX94ga0jTG1duZLh8_Y1f2rospsAc43yKlctLN43Bqn55FnAc9NpotE4vVFWKDe8XSYmTfHJ6c03WfaJwVTXosdNfW-7osD9TFkaoJQ2cT-OVVXt9fhSJPafa-ytcp2jIaqETjNeMzaL9y78w8UhzZfpFY-R4pPcSQEUslMhib_w8dm42hmuTKpgIgyrzpN2JetAlQ" alt="Detail 3" />
          </div>

          {/* Wide Panoramic */}
          <div className="col-span-12 group relative overflow-hidden h-[500px] bg-surface-container rounded-sm mt-8">
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-10">
              <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">A Symphony of Senses</h2>
              <div className="w-24 h-px bg-gold/50 mb-6" />
              <p className="text-on-surface-variant max-w-xl text-lg font-light italic">
                Our philosophy extends beyond the palate, engaging the soul through meticulous design and whispered elegance.
              </p>
            </div>
            <img className="w-full h-full object-cover opacity-40 transition-opacity duration-700 group-hover:opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJ-ZEYDFaRzbi9e_ulKknDHp2Z9yenfNpgYp2yvtwBJONhnPdHbNVh_Al99hi6FjpsuedlyanW-l86Y_Rp4eZPLG72hpziOv9kpFj3ZTdBX2MmeaJbRP-sUuTZuN_xxt6WmSMeVBWDkhBnPGWp2wtr2w-0dHaHOmFDMmEvz2QgH53U53lZ2u959Hr7UNYMuNreS7GJBRidzhDdMO1WmzOe7SOVqwoKKddMExL6DOiofEP98nDZWKOaQmBti8ITyNHaDOhsZjzpY4w" alt="Panoramic" />
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <Section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="bg-surface-container/50 backdrop-blur-xl p-8 md:p-16 border border-white/5 relative z-20">
          <span className="font-sans text-gold block mb-8 uppercase tracking-widest text-[10px]">Spatial Design</span>
          <h2 className="font-serif text-4xl mb-8 text-on-surface">Architectural Silence</h2>
          <p className="text-on-surface-variant font-light leading-relaxed mb-10">
            The interior of L'ESSENCE was conceived by minimalist visionary Julian Thorne. Every surface, from the hand-troweled obsidian walls to the custom-cast bronze fixtures, is designed to absorb noise and reflect light in its most ethereal form.
          </p>
          <div className="flex items-center gap-4 text-gold">
            <span className="w-6 h-px bg-gold" />
            <span className="font-sans uppercase tracking-widest text-[10px]">Crafted by Thorne Studios</span>
          </div>
        </div>
        <div className="relative h-[600px] -ml-20 hidden md:block overflow-hidden rounded-sm">
          <img 
            className="w-full h-full object-cover shadow-2xl" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfV-obqIFmg1Mhsb3xRamaOp1n6kliBylnniShkOzezbmi2d5c1kxUsNA1SiS57b_dLQuInj7P6TBM1NvhxBU1YPAqf_Q6gV1FwEGuDJJnPF-vVrLqnSz_I4jfGQQtWpeDlqBPfeH2b-lE9-n_oXMCHT8yswD0B8Qgz58QivdhRwM8_dxbWUbOngTXLkOonzeixqcO83o5uh54S3ppv13hvkeoap_g4hvUnyzfT-Pej2PqifRI73lotFtMFzGddRwy4CNxzkrnxTg" 
            alt="Architectural Detail" 
          />
        </div>
      </Section>
    </div>
  );
};
