import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { Reservations } from './pages/Reservations';
import { TheStory } from './pages/TheStory';
import { Experience } from './pages/Experience';
import { Cellar } from './pages/Cellar';
import { Source } from './pages/Source';

import { Privacy } from './pages/Privacy';
import { Press } from './pages/Press';
import { Careers } from './pages/Careers';
import { Contact } from './pages/Contact';
import { PrivateSuite } from './pages/PrivateSuite';
import { Atelier } from './pages/Atelier';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="menu" element={<Menu />} />
          <Route path="reservations" element={<Reservations />} />
          <Route path="story" element={<TheStory />} />
          <Route path="experience" element={<Experience />} />
          <Route path="cellar" element={<Cellar />} />
          <Route path="source" element={<Source />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="press" element={<Press />} />
          <Route path="careers" element={<Careers />} />
          <Route path="contact" element={<Contact />} />
          <Route path="private-suite" element={<PrivateSuite />} />
          <Route path="atelier" element={<Atelier />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
