import { motion } from 'framer-motion';

const Stores = () => {
    return (
        <section id="tiendas" className="stores">
            <div className="section-header">
                <p className="section-label">Nos Boutiques</p>
                <h2 className="section-title">Visitez-Nous</h2>
                <div className="section-divider"></div>
            </div>
            <div className="stores-grid">
                {[
                    { city: 'México', address: 'Av. Presidente Masaryk 430<br />Polanco, CDMX' },
                    { city: 'Monterrey', address: 'Av. Gómez Morín 3000<br />San Pedro Garza García' },
                    { city: 'Guadalajara', address: 'Av. Acueducto 4851<br />Puerta de Hierro' }
                ].map((store, index) => (
                    <motion.div
                        key={store.city}
                        className="store-card"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{
                            duration: 0.8,
                            ease: [0.16, 1, 0.3, 1],
                            delay: (index % 3) * 0.15
                        }}
                    >
                        <div className="store-icon">◆</div>
                        <h3 className="store-city">{store.city}</h3>
                        <p className="store-address" dangerouslySetInnerHTML={{ __html: store.address }}></p>
                        <p className="store-hours">Lun - Sam · 10h00 - 20h00</p>
                        <a href="#" className="store-link">Voir la carte</a>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Stores;
