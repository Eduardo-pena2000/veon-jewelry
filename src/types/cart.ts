export interface CartItem {
    id: string; // collectionKey-index (e.g. anillos-0)
    name: string;
    price: string;
    quantity: number;
    imageIcon: string;
}

export interface CartContextType {
    cartItems: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    isCartOpen: boolean;
    toggleCart: () => void;
    cartTotal: number;
    cartCount: number;
    clearCart: () => void;
}
