import { motion } from 'framer-motion';

const Testimonials = () => {
    return (
        <section className="testimonials">
            <div className="section-header">
                <p className="section-label">Témoignages</p>
                <h2 className="section-title">Nos Clients</h2>
                <div className="section-divider"></div>
            </div>
            <div className="testimonials-grid">
                {[
                    {
                        stars: "★ ★ ★ ★ ★",
                        text: "Une expérience exceptionnelle du début à la fin. L'attention aux détails et la qualité incomparable font de VÉON une maison de joaillerie à part.",
                        author: "María González"
                    },
                    {
                        stars: "★ ★ ★ ★ ★",
                        text: "L'élégance et la sophistication de VÉON ont dépassé toutes mes attentes. Le service personnalisé a rendu cette expérience vraiment inoubliable.",
                        author: "Carlos Mendoza"
                    },
                    {
                        stars: "★ ★ ★ ★ ★",
                        text: "Chaque pièce est une œuvre d'art. La qualité des matériaux et l'artisanat sont exceptionnels. VÉON incarne le vrai luxe.",
                        author: "Ana Rodríguez"
                    }
                ].map((testimonial, index) => (
                    <motion.div
                        key={index}
                        className="testimonial-card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{
                            duration: 0.8,
                            ease: [0.16, 1, 0.3, 1],
                            delay: (index % 3) * 0.15
                        }}
                    >
                        <div className="testimonial-stars">{testimonial.stars}</div>
                        <p className="testimonial-text">{testimonial.text}</p>
                        <p className="testimonial-author">{testimonial.author}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
