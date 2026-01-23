"use client";
import { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const storedCart = localStorage.getItem('cartItems');
        if (storedCart) {
            setCartItems(JSON.parse(storedCart));
        }
    },[])

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));   
    },[cartItems])
    const addToCart = (product) =>{
        setCartItems((prev) => {
            const existingItem = prev.find((item) => item.id === product.id);
            if (existingItem) {
                return prev.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                return [...prev, { ...product, quantity: 1 }];
            }
        })
    }

    const decreaseQuantity = (productId) => {
        // if quantity is 0, remove the item from cart
        setCartItems((prev) => {
            return prev.map((item) => {
                if (item.id === productId) {
                    const newQuantity = item.quantity - 1;
                    return { ...item, quantity: newQuantity > 0 ? newQuantity : setCartItems((prev) => prev.filter((item) => item.id !== productId)) };
                }
                return item;
            });
        });

    }

    const removeFromCart = (productId) =>{
        setCartItems((prev) => prev.filter((item) => item.id !== productId));
    }

    const clearCart = () => {
        setCartItems([]);
    }

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, decreaseQuantity }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    return useContext(CartContext);
}