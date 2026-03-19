
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1 className="hero-title">VÉON</h1>
                <div className="hero-divider"></div>
                <p className="hero-subtitle">Haute Joaillerie depuis 1896</p>
                <Link to="/#colecciones" className="cta-button">Découvrir</Link>
            </div>
        </section>
    );
};

export default Hero;
