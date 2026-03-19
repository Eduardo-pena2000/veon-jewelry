
const Newsletter = () => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Merci de votre inscription ! Nous vous tiendrons informé de nos nouveautés.');
    };

    return (
        <section className="newsletter">
            <div className="newsletter-content">
                <h2 className="newsletter-title">La Newsletter VÉON</h2>
                <div className="section-divider"></div>
                <p className="newsletter-text">
                    Recevez en exclusivité nos nouvelles collections, invitations privées
                    et actualités de la Maison.
                </p>
                <form className="newsletter-form" onSubmit={handleSubmit}>
                    <input type="email" placeholder="Votre adresse e-mail" className="newsletter-input" required />
                    <button type="submit" className="newsletter-button">S'inscrire</button>
                </form>
            </div>
        </section>
    );
};

export default Newsletter;
