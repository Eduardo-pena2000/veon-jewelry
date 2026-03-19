
import { Link } from 'react-router-dom';

const Craftsmanship = () => {
    return (
        <section className="craftsmanship">
            <div className="craftsmanship-content">
                <div className="craftsmanship-text">
                    <p className="section-label">Savoir-Faire</p>
                    <h2 className="craftsmanship-title">L'Excellence Artisanale</h2>
                    <div className="section-divider" style={{ marginLeft: 0 }}></div>
                    <p className="craftsmanship-description">
                        Cada creación VÉON es el resultado de generaciones de maestría artesanal.
                        Nuestros artesanos combinan técnicas centenarias con innovación contemporánea
                        para crear piezas que trascienden el tiempo.
                    </p>
                    <ul className="craftsmanship-features">
                        <li>Or 18 carats certifié</li>
                        <li>Diamants certifiés GIA</li>
                        <li>Garantie à vie</li>
                        <li>Service de personnalisation</li>
                    </ul>
                    <Link to="/#contacto" className="cta-button">Prendre Rendez-vous</Link>
                </div>
                <div className="craftsmanship-image">
                    <div className="placeholder-image">
                        <span>⚒</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Craftsmanship;
