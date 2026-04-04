import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = ({ onOpenUser }: { onOpenUser: () => void }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate(); // Usaremos esto para navegar sin avisos
    const { toggleCart, cartCount } = useCart();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    // Función para manejar el clic en los enlaces de la sección
    const handleNavClick = (hash: string) => {
        closeMenu();
        // Navegamos a la raíz con el hash, esto es limpio para React Router
        navigate(`/${hash}`);
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <>
            <nav>
                <div className="nav-container">
                    <Link to="/" className="logo" onClick={scrollToTop}>VÉON</Link>   
                    <ul className="nav-links">
                        {/* Usamos un span o div con estilo de link para evitar el warning del componente Link */}
                        <li><span onClick={() => handleNavClick('#colecciones')} className="nav-link" style={{ cursor: 'pointer' }}>Colecciones</span></li>
                        <li><span onClick={() => handleNavClick('#joyeria')} className="nav-link" style={{ cursor: 'pointer' }}>Haute Joaillerie</span></li>
                        <li><span onClick={() => handleNavClick('#nosotros')} className="nav-link" style={{ cursor: 'pointer' }}>La Maison</span></li>
                        <li><span onClick={() => handleNavClick('#tiendas')} className="nav-link" style={{ cursor: 'pointer' }}>Boutiques</span></li>
                        <li><span onClick={() => handleNavClick('#contacto')} className="nav-link" style={{ cursor: 'pointer' }}>Contacto</span></li>
                    </ul>
                    <div className="nav-actions">
                        <div className="nav-icon" title="Buscar">⌕</div>
                        <div 
                            className="nav-icon" 
                            onClick={onOpenUser} 
                            style={{ cursor: 'pointer' }}
                        >
                            ◯
                        </div>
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
                    <li><span onClick={() => handleNavClick('#colecciones')} style={{ cursor: 'pointer' }}>Colecciones</span></li>
                    <li><span onClick={() => handleNavClick('#joyeria')} style={{ cursor: 'pointer' }}>Haute Joaillerie</span></li>
                    <li><span onClick={() => handleNavClick('#nosotros')} style={{ cursor: 'pointer' }}>La Maison</span></li>
                    <li><span onClick={() => handleNavClick('#tiendas')} style={{ cursor: 'pointer' }}>Boutiques</span></li>
                    <li><span onClick={() => handleNavClick('#contacto')} style={{ cursor: 'pointer' }}>Contacto</span></li>
                </ul>
            </div>
        </>
    );
};

export default Navbar;