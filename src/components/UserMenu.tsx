import { X, Moon, Sun, Languages } from 'lucide-react';
import { useState, useEffect } from 'react';

interface UserMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const UserMenu = ({ isOpen, onClose }: UserMenuProps) => {
  // 1. Inicializamos el estado leyendo de localStorage
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('themeMode');
    return savedTheme === 'dark';
  });

  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isAnimating, setIsAnimating] = useState(false);

  // 2. Efecto automático: Si isDark cambia, aplicamos la clase y guardamos en memoria
useEffect(() => {
  if (isDark) {
    // Cambiamos document.body por document.documentElement
    document.documentElement.classList.add('dark-mode');
    localStorage.setItem('themeMode', 'dark');
  } else {
    document.documentElement.classList.remove('dark-mode');
    localStorage.setItem('themeMode', 'light');
  }
}, [isDark]);

  // Efecto para la animación del menú
  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      const timer = setTimeout(() => setIsAnimating(true), 10);
      return () => clearTimeout(timer);
    } else {
      setIsAnimating(false);
    }
  }, [isOpen]);

  if (!shouldRender) return null;

  return (
    <div 
      style={{ 
        position: 'fixed', 
        inset: 0, 
        zIndex: 9999,
        visibility: shouldRender ? 'visible' : 'hidden',
        pointerEvents: 'none' 
      }}
    >
      {/* OVERLAY */}
      <div 
        className="cart-overlay active" 
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'black',
          opacity: isAnimating ? 0.5 : 0,
          transition: 'opacity 0.3s ease',
          cursor: 'pointer',
          pointerEvents: 'auto'
        }}
      />
      
      {/* PANEL LATERAL */}
      <div 
        className="cart-container active"
        onTransitionEnd={() => {
          if (!isOpen) setShouldRender(false);
        }}
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          height: '100%',
          width: '400px',
          maxWidth: '100vw',
          backgroundColor: 'white',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-4px 0 15px rgba(0,0,0,0.1)',
          transform: isAnimating ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.3s ease-out',
          pointerEvents: 'auto'
        }}
      >
        {/* HEADER */}
        <div style={{ 
          padding: '2rem', 
          borderBottom: '1px solid var(--cream)', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center' 
        }}>
          <h2 style={{ 
            fontSize: '1.5rem', 
            fontFamily: 'var(--font-serif)', 
            color: 'var(--black)',
            margin: 0,
            textTransform: 'uppercase'
          }}>
            Mon Compte
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', outline: 'none' }}>
            <X size={24} strokeWidth={2} color="var(--black)" />
          </button>
        </div>

        {/* CONTENIDO */}
        <div className="cart-items" style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            
            {/* BOTÓN MODO OSCURO/CLARO */}
            <div 
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
              // 3. El onClick ahora es súper limpio, el useEffect hace el resto
              onClick={() => setIsDark(!isDark)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                {isDark ? <Sun size={20} strokeWidth={1} /> : <Moon size={20} strokeWidth={1} />}
                <span style={{ fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '500' }}>
                  {isDark ? 'MODE CLAIR' : 'MODE SOMBRE'}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <Languages size={20} strokeWidth={1} />
                <span style={{ fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '500' }}>LANGUE</span>
              </div>
              <select style={{ 
                width: '100%', 
                padding: '12px', 
                border: '1px solid var(--cream)', 
                background: 'none', 
                fontSize: '0.8rem',
                outline: 'none',
                cursor: 'pointer'
              }}>
                <option>ESPAÑOL</option>
                <option>ENGLISH</option>
                <option>FRANÇAIS</option>
              </select>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="cart-footer" style={{ padding: '2rem', borderTop: '1px solid var(--cream)' }}>
          <button className="checkout-button" onClick={onClose} style={{ 
            width: '100%', 
            padding: '15px', 
            backgroundColor: 'black', 
            color: 'white', 
            border: 'none', 
            letterSpacing: '2px', 
            cursor: 'pointer',
            fontWeight: '600',
            textTransform: 'uppercase'
          }}>
            ENREGISTRER
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserMenu;