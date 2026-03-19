
const Contact = () => {
    return (
        <section id="contacto" className="contact">
            <div className="section-header">
                <p className="section-label">Contactez-Nous</p>
                <h2 className="section-title">À Votre Service</h2>
                <div className="section-divider"></div>
            </div>
            <div className="contact-methods">
                <div className="contact-item">
                    <div className="contact-icon">◆</div>
                    <span className="contact-label">Boutiques</span>
                    <a href="#tiendas" className="contact-link">Trouver une boutique</a>
                </div>
                <div className="contact-item">
                    <div className="contact-icon">✉</div>
                    <span className="contact-label">E-mail</span>
                    <a href="mailto:contact@veon.com" className="contact-link">contact@veon.com</a>
                </div>
                <div className="contact-item">
                    <div className="contact-icon">☎</div>
                    <span className="contact-label">Téléphone</span>
                    <a href="tel:+5212345678" className="contact-link">+52 1 234 567 890</a>
                </div>
            </div>
        </section>
    );
};

export default Contact;
