
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { jewelryData } from '../data/jewelryData';
import { motion } from 'framer-motion';

const CollectionDetail = () => {
    const { id } = useParams<{ id: string }>();
    const collection = id ? jewelryData[id] : null;
    const { addToCart } = useCart();

    if (!collection) {
        return (
            <div style={{ padding: '10rem 4%', textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h2 className="section-title">Collection introuvable</h2>
                <Link to="/" className="cta-button">Retour à l'accueil</Link>
            </div>
        );
    }

    return (
        <section className="featured" style={{ paddingTop: collection.heroImage ? '0' : '8rem', minHeight: '100vh', background: 'var(--cream)' }}>
            {collection.heroImage && (
                <div className="collection-hero" style={{
                    width: '100%',
                    height: 'auto',
                    position: 'relative',
                    marginBottom: '4rem'
                }}>
                    <img
                        src={collection.heroImage}
                        alt={collection.title}
                        style={{
                            width: '100%',
                            height: 'auto',
                            display: 'block'
                        }}
                    />
                    <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        width: '100%',
                        height: '50%',
                        background: 'linear-gradient(to top, var(--cream) 0%, transparent 100%)'
                    }}></div>
                </div>
            )}

            <div className="section-header" style={{ marginTop: collection.heroImage ? '-2rem' : '0', position: 'relative', zIndex: 1 }}>
                <p className="section-label">{collection.subtitle}</p>
                <h2 className="section-title">{collection.title}</h2>
                <div className="section-divider"></div>
            </div>

            <div className="featured-grid" style={{ marginTop: '2rem' }}>
                {collection.items.map((item, index) => (
                    <motion.div
                        key={index}
                        className="featured-item"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{
                            duration: 0.8,
                            ease: [0.16, 1, 0.3, 1],
                            delay: (index % 4) * 0.1
                        }}
                    >
                        <div className="featured-image">
                            <div className="placeholder-img">{item.icon}</div>
                        </div>
                        <div className="featured-info">
                            <h3 className="featured-name">{item.name}</h3>
                            <p className="featured-description">{item.material} · {item.stones}</p>
                            <span className="featured-link" style={{ marginBottom: '1rem', display: 'block', color: 'var(--gold)' }}>{item.price}</span>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-start' }}>
                                <button
                                    onClick={() => addToCart({
                                        id: `${id}-${index}`,
                                        name: item.name,
                                        price: item.price,
                                        quantity: 1,
                                        imageIcon: item.icon
                                    })}
                                    className="cta-button"
                                    style={{ padding: '0.5rem 1.5rem', fontSize: '0.9rem', width: '100%', cursor: 'pointer' }}
                                >
                                    Ajouter au Panier
                                </button>
                                <Link to="/#contacto" className="featured-link" style={{ fontSize: '0.9rem' }}>Demander Information</Link>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                <Link to="/" className="featured-link">← Retour aux collections</Link>
            </div>
        </section>
    );
};

export default CollectionDetail;
