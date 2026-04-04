        import { createContext, useContext, useState, useEffect } from 'react';
        import type { ReactNode } from 'react';
        import type { CartItem, CartContextType } from '../types/cart';

        const CartContext = createContext<CartContextType | undefined>(undefined);


        export const CartProvider = ({ children }: { children: ReactNode }) => {
            // Initialize state from localStorage if available
            const [cartItems, setCartItems] = useState<CartItem[]>(() => {
                try {
                    const savedCart = localStorage.getItem('veon_cart');
                    return savedCart ? JSON.parse(savedCart) : [];
                } catch (error) {
                    console.error("Failed to parse cart from local storage", error);
                    return [];
                }
            });

            const [isCartOpen, setIsCartOpen] = useState(false);

            // Save to localStorage whenever cart changes
            useEffect(() => {
                localStorage.setItem('veon_cart', JSON.stringify(cartItems));
            }, [cartItems]);

            const addToCart = (newItem: CartItem) => {
                setCartItems(prevItems => {
                    const existingItem = prevItems.find(item => item.id === newItem.id);
                    if (existingItem) {
                        return prevItems.map(item =>
                            item.id === newItem.id
                                ? { ...item, quantity: item.quantity + newItem.quantity }
                                : item
                        );
                    }
                    return [...prevItems, newItem];
                });
                setIsCartOpen(true); // Auto-open cart when adding an item
            };

            const removeFromCart = (id: string) => {
                setCartItems(prevItems => prevItems.filter(item => item.id !== id));
            };

            const updateQuantity = (id: string, quantity: number) => {
                if (quantity <= 0) {
                    removeFromCart(id);
                    return;
                }
                setCartItems(prevItems =>
                    prevItems.map(item =>
                        item.id === id ? { ...item, quantity } : item
                    )
                );
            };
            

            const toggleCart = () => setIsCartOpen(prev => !prev);

            // Helper function to parse MXN price strings to numbers for calculation
            const parsePrice = (priceStr: string) => {
                // Remove '$', ' MXN', and ',' to parse as a float
                const cleanStr = priceStr.replace('$', '').replace(' MXN', '').replace(/,/g, '');
                return parseFloat(cleanStr) || 0;
            };

            const cartTotal = cartItems.reduce((total, item) => total + (parsePrice(item.price) * item.quantity), 0);
            const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
            const clearCart = () => {setCartItems(() => {return []; });
        };
            return (
                <CartContext.Provider value={{
                    cartItems,
                    addToCart,
                    removeFromCart,
                    updateQuantity,
                    isCartOpen,
                    toggleCart,
                    cartTotal,
                    cartCount,
                    clearCart
                }}>
                    {children}
                </CartContext.Provider>
            );
        };

        export const useCart = () => {
            const context = useContext(CartContext);
            if (context === undefined) {
                throw new Error('useCart must be used within a CartProvider');
            }
            return context;
        };
