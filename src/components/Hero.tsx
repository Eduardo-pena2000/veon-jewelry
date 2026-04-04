import { Link } from 'react-router-dom';

const Hero = () => {
    // Función para deslizarse suavemente hacia la sección de colecciones
    const scrollToCollections = (e: React.MouseEvent<HTMLAnchorElement>) => {
        // Prevenimos el salto brusco predeterminado
        e.preventDefault(); 
        
        // Buscamos la sección por su ID
        const element = document.getElementById('colecciones');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section className="hero">
            <div className="hero-content">
                <h1 className="hero-title">VÉON</h1>
                <div className="hero-divider"></div>
                <p className="hero-subtitle">Haute Joaillerie depuis 1896</p>
                <Link to="/#colecciones" className="cta-button"onClick={scrollToCollections}>Découvrir </Link>
            </div>
        </section>
    );
};

export default Hero;