import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';

const Cart = () => {
    const { isCartOpen, toggleCart, cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();

    const formatPrice = (amount: number) => {
        return new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="cart-backdrop"
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100vw',
                            height: '100vh',
                            backgroundColor: 'black',
                            zIndex: 999
                        }}
                    />

                    {/* Cart Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="cart-drawer"
                        style={{
                            position: 'fixed',
                            top: 0,
                            right: 0,
                            width: '400px',
                            maxWidth: '100vw',
                            height: '100vh',
                            backgroundColor: 'white',
                            zIndex: 1000,
                            display: 'flex',
                            flexDirection: 'column',
                            boxShadow: '-4px 0 15px rgba(0,0,0,0.1)'
                        }}
                    >
                        <div style={{ padding: '2rem', borderBottom: '1px solid var(--cream)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)', color: 'var(--black)' }}>Votre Panier</h2>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                {/* BOTÓN VIDER: Ahora usa la misma lógica que "Retirer" */}
                                {cartItems.length > 0 && (
                                    <button 
                                        type="button"
                                        onClick={() => clearCart()} // Forzamos ejecución con flecha
                                        style={{ 
                                            fontSize: '0.8rem', 
                                            color: 'var(--gray)', 
                                            textDecoration: 'underline', 
                                            background: 'none', 
                                            border: 'none', 
                                            cursor: 'pointer',
                                            padding: '5px' // Más área de clic
                                        }}
                                    >
                                        Vider
                                    </button>
                                )}
                                <button onClick={toggleCart} style={{ background: 'none', border: 'none', cursor: 'pointer', outline: 'none' }}>
                                    <X size={24} color="var(--black)" />
                                </button>
                            </div>
                        </div>

                        <div style={{ flex: 1, overflowY: 'auto', padding: '2rem' }}>
                            {cartItems.length === 0 ? (
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--gray)' }}>
                                    <ShoppingBag size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                                    <p>Votre panier est vide</p>
                                    <button onClick={toggleCart} className="cta-button" style={{ marginTop: '2rem' }}>
                                        Continuer les achats
                                    </button>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                    {cartItems.map((item) => (
                                        <div key={item.id} style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--cream)', paddingBottom: '1.5rem' }}>
                                            <div style={{ width: '80px', height: '80px', backgroundColor: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
                                                {item.imageIcon}
                                            </div>
                                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                                <div>
                                                    <h3 style={{ fontSize: '1rem', fontFamily: 'var(--font-serif)', marginBottom: '0.25rem' }}>{item.name}</h3>
                                                    <p style={{ color: 'var(--gold)', fontSize: '0.9rem', fontWeight: 500 }}>{item.price}</p>
                                                </div>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--cream)' }}>
                                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ padding: '0.25rem 0.5rem', background: 'none', border: 'none', cursor: 'pointer' }}>
                                                            <Minus size={14} />
                                                        </button>
                                                        <span style={{ padding: '0 0.5rem', fontSize: '0.9rem' }}>{item.quantity}</span>
                                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ padding: '0.25rem 0.5rem', background: 'none', border: 'none', cursor: 'pointer' }}>
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>
                                                    <button onClick={() => removeFromCart(item.id)} style={{ fontSize: '0.8rem', color: 'var(--gray)', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer' }}>
                                                        Retirer
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {cartItems.length > 0 && (
                            <div style={{ padding: '2rem', borderTop: '1px solid var(--cream)', backgroundColor: 'white' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 500 }}>
                                    <span>Total</span>
                                    <span>{formatPrice(cartTotal)}</span>
                                </div>
                                <button className="cta-button" style={{ width: '100%', textAlign: 'center' }}>
                                    Procéder au paiement
                                </button>
                                <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--gray)', marginTop: '1rem' }}>
                                    Taxes et frais d'expédition calculés à l'étape suivante.
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default Cart;