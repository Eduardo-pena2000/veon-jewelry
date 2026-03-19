
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CollectionDetail from './pages/CollectionDetail';
import Cart from './components/Cart';
import './App.css';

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
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Cart />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection/:id" element={<CollectionDetail />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
