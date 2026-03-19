import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    const { toggleCart, cartCount } = useCart();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    // Helper to determine if we are on home page for smooth scroll vs navigation
    const getLink = (hash: string) => {
        return location.pathname === '/' ? hash : `/${hash}`;
    };

    return (
        <>
            <nav>
                <div className="nav-container">
                    <Link to="/" className="logo">VÉON</Link>
                    <ul className="nav-links">
                        <li><a href={getLink('#colecciones')} className="nav-link">Colecciones</a></li>
                        <li><a href={getLink('#joyeria')} className="nav-link">Haute Joaillerie</a></li>
                        <li><a href={getLink('#nosotros')} className="nav-link">La Maison</a></li>
                        <li><a href={getLink('#tiendas')} className="nav-link">Boutiques</a></li>
                        <li><a href={getLink('#contacto')} className="nav-link">Contacto</a></li>
                    </ul>
                    <div className="nav-actions">
                        <div className="nav-icon" title="Buscar">⌕</div>
                        <div className="nav-icon" title="Cuenta">◯</div>
                        <div className="nav-icon-container" title="Panier" onClick={toggleCart} style={{ position: 'relative', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                            <ShoppingBag size={20} strokeWidth={1} />
                            {cartCount > 0 && (
                                <span style={{
                                    position: 'absolute',
                                    top: '-6px',
                                    right: '-6px',
                                    backgroundColor: 'var(--gold)',
                                    color: 'white',
                                    fontSize: '0.65rem',
                                    width: '16px',
                                    height: '16px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 'bold'
                                }}>
                                    {cartCount}
                                </span>
                            )}
                        </div>
                        <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                </div>
            </nav>

            <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
                <ul className="mobile-menu-links">
                    <li><a href={getLink('#colecciones')} onClick={closeMenu}>Colecciones</a></li>
                    <li><a href={getLink('#joyeria')} onClick={closeMenu}>Haute Joaillerie</a></li>
                    <li><a href={getLink('#nosotros')} onClick={closeMenu}>La Maison</a></li>
                    <li><a href={getLink('#tiendas')} onClick={closeMenu}>Boutiques</a></li>
                    <li><a href={getLink('#contacto')} onClick={closeMenu}>Contacto</a></li>
                </ul>
            </div>
        </>
    );
};

export default Navbar;
