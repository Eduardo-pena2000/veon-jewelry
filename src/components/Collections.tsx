import { motion } from 'framer-motion';

const Collections = ({ onOpenCollection }: { onOpenCollection: (key: string) => void }) => {
    return (
        <section id="colecciones" className="collections">
            <div className="section-header">
                <p className="section-label">Nuestras Colecciones</p>
                <h2 className="section-title">L'Art de la Joaillerie</h2>
                <div className="section-divider"></div>
                <p className="section-description">
                    Cada colección VÉON es una celebración de la artesanía excepcional y el diseño atemporal,
                    creada para aquellos que aprecian la verdadera elegancia.
                </p>
            </div>
            <div className="collections-grid">
                {[
                    { key: 'joyeria', icon: '◇', name: 'Joyería', count: 'Colección General' },
                    { key: 'anillos', icon: '○', name: 'Anillos', count: 'Símbolos de eternidad' },
                    { key: 'collares', icon: '◊', name: 'Collares', count: 'Elegancia al cuello' },
                    { key: 'pulseras', icon: '◈', name: 'Pulseras', count: 'Delicadeza refinada' },
                    { key: 'aretes', icon: '✦', name: 'Aretes', count: 'Marco perfecto' },
                    { key: 'edicion-limitada', icon: '✧', name: 'Édition Limitée', count: 'Piezas únicas' }
                ].map((item, index) => (
                    <motion.div
                        key={item.key}
                        className="collection-card"
                        onClick={() => onOpenCollection(item.key)}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{
                            duration: 0.8,
                            ease: [0.16, 1, 0.3, 1],
                            delay: (index % 4) * 0.1
                        }}
                    >
                        <div className="collection-icon">{item.icon}</div>
                        <h3 className="collection-name">{item.name}</h3>
                        <p className="collection-count">{item.count}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Collections;
