
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CollectionDetail from './pages/CollectionDetail';
import Cart from './components/Cart';
import UserMenu from './components/UserMenu'; // Importalo aquí
import { useState } from 'react'; // Necesitaremos un estado aquí
import './App.css';
import ScrollToHashElement from './components/ScrollToHashElement';

// Component to handle scroll restoration
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Animation observer removed in favor of framer-motion

function App() {
  // Estado global para el menú de usuario
  const [isUserOpen, setIsUserOpen] = useState(false);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <ScrollToHashElement />

      {/* Le pasamos la función para abrir el menú al Navbar */}
      <Navbar onOpenUser={() => setIsUserOpen(true)} />
      
      <Cart />
      
      {/* El menú de usuario ahora vive aquí, igual que el Cart */}
      <UserMenu isOpen={isUserOpen} onClose={() => setIsUserOpen(false)} />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection/:id" element={<CollectionDetail />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
