import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
    persist(
        (set, get) => ({
            cartItems: [],
            totalItems: 0,
            addToCart: (product, quantity = 1) => {
                const cartItems = get().cartItems;
                const existItem = cartItems.find((x) => x._id === product._id);

                const numQuantity = Number(quantity) || 1;
                const price = Number(product.price) || 0;
                const stock = Number(product.stock) || 0;

                let newItems;
                if (existItem) {
                    const currentQty = Number(existItem.quantity) || 0;
                    const availableQty = Math.min(numQuantity, stock - currentQty);

                    if (availableQty <= 0 && stock > 0) {
                        // Already at max stock
                        return;
                    }

                    newItems = cartItems.map((x) =>
                        x._id === existItem._id ? { ...x, quantity: Math.min(stock, currentQty + numQuantity) } : x
                    );
                } else {
                    const finalQty = Math.min(numQuantity, stock);
                    newItems = [...cartItems, { ...product, price, quantity: finalQty }];
                }

                const total = newItems.reduce((acc, item) => acc + (Number(item.quantity) || 0), 0);
                set({ cartItems: newItems, totalItems: total });
            },
            removeFromCart: (id) => {
                const newItems = get().cartItems.filter((x) => x._id !== id);
                const total = newItems.reduce((acc, item) => acc + (Number(item.quantity) || 0), 0);
                set({ cartItems: newItems, totalItems: total });
            },
            updateQuantity: (id, quantity) => {
                const cartItems = get().cartItems;
                const item = cartItems.find(x => x._id === id);
                if (!item) return;

                const stock = Number(item.stock) || 0;
                const numQuantity = Math.min(stock, Math.max(1, Number(quantity) || 1));

                const newItems = cartItems.map((x) =>
                    x._id === id ? { ...x, quantity: numQuantity } : x
                );
                const total = newItems.reduce((acc, item) => acc + (Number(item.quantity) || 0), 0);
                set({ cartItems: newItems, totalItems: total });
            },
            clearCart: () => set({ cartItems: [], totalItems: 0 }),
        }),
        {
            name: 'cart-storage',
        }
    )
);

export default useCartStore;
