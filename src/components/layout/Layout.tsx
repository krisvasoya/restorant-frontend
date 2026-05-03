import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { PageTransition } from '../ui/PageTransition';
import { AnimatePresence } from 'framer-motion';
import { CustomCursor } from '../ui/CustomCursor';
import { Preloader } from '../ui/Preloader';

export const Layout = () => {
  const location = useLocation();

  return (
    <div className="relative min-h-screen bg-obsidian selection:bg-gold selection:text-obsidian overflow-x-hidden">
      <Preloader />
      <CustomCursor />
      
      {/* Cinematic Textures */}
      <div className="film-grain" />
      <div className="vignette" />

      <Navbar />
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};
