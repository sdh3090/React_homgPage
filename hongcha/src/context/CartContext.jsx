import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

const STORAGE_KEY = "hongcha_cart_v1";

function safeParseCart(value) {
    try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export function CartProvider({ children }) {
    // ✅ 초기 렌더에서 localStorage 값으로 시작
    const [cartItems, setCartItems] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? safeParseCart(saved) : [];
    });
    // cartItems: [{ id, name, img, price, qty }]

     // ✅ cartItems가 바뀔 때마다 localStorage 저장
     useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
     }, [cartItems]);

    const addToCart = (product) => {
        setCartItems((prev) => {
            const exists = prev.find((p) => p.id === product.id);

            // 이미 있으면 수량 +1
            if (exists) {
                return prev.map((p) =>
                    p.id === product.id ? {...p, qty: p.qty + 1} : p
                );
            }

            // 없으면 새로 추가
            return [...prev, {...product, qty: 1}];
        });
    };

    const removeFromCart = (id) => {
        setCartItems((prev) => prev.filter((p) => p.id !== id));
    };

    const changeQty = (id, qty) => {
        setCartItems((prev) => 
            prev.map((p) => (p.id === id ? {...p, qty: Math.max(1, qty)} : p))
        );
    };

    const clearCart = () => setCartItems([]);

    const totalPrice = useMemo(() => {
        return cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    }, [cartItems]);

    const value = {
        cartItems,
        addToCart,
        removeFromCart,
        changeQty,
        clearCart,
        totalPrice,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx ) throw new Error("useCart must be used within CartProvider");
    return ctx;
}