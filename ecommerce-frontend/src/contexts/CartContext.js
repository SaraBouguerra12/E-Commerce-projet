import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [cart, setCart] = useState(null);

  // Ajoute le token à chaque requête si l'utilisateur est connecté
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [user]);

  // Récupérer le panier depuis le backend
  const fetchCart = async () => {
    if (!user) {
      // Utilisateur non connecté : panier local
      const localCart = JSON.parse(localStorage.getItem('guestCart')) || [];
      setCartItems(localCart);
      return;
    }
    try {
      const res = await axios.get('/api/cart');
      setCart(res.data);
      setCartItems(res.data.items || []);
    } catch (err) {
      console.error('Erreur fetchCart', err);
    }
  };

  // Ajouter au panier
  const addToCart = async (productId, quantity = 1) => {
    if (!user) {
      // Gestion panier local (invité)
      const existing = cartItems.find(item => item.product?.id === productId || item.productId === productId);
      let updated;
      if (existing) {
        updated = cartItems.map(item =>
          (item.product?.id === productId || item.productId === productId)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        updated = [...cartItems, { productId, quantity }];
      }
      setCartItems(updated);
      localStorage.setItem('guestCart', JSON.stringify(updated));
      return;
    }
    try {
      await axios.post(`/api/cart/add/${productId}?quantity=${quantity}`);
      fetchCart(); // Rafraîchit le panier depuis le serveur
    } catch (err) {
      console.error('Erreur addToCart', err);
    }
  };

  // Supprimer du panier
  const removeFromCart = async (itemId) => {
    if (!user) {
      const updated = cartItems.filter(item => item.id !== itemId && item.productId !== itemId);
      setCartItems(updated);
      localStorage.setItem('guestCart', JSON.stringify(updated));
      return;
    }
    try {
      await axios.delete(`/api/cart/remove/${itemId}`);
      fetchCart();
    } catch (err) {
      console.error('Erreur removeFromCart', err);
    }
  };

  // Mettre à jour la quantité
  const updateQuantity = async (itemId, quantity) => {
    if (!user) {
      const updated = cartItems.map(item =>
        (item.id === itemId || item.productId === itemId) ? { ...item, quantity } : item
      ).filter(item => item.quantity > 0);
      setCartItems(updated);
      localStorage.setItem('guestCart', JSON.stringify(updated));
      return;
    }
    try {
      await axios.put(`/api/cart/update/${itemId}?quantity=${quantity}`);
      fetchCart();
    } catch (err) {
      console.error('Erreur updateQuantity', err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user]); // recharge le panier quand l'utilisateur change

  return (
    <CartContext.Provider value={{ cartItems, cart, addToCart, removeFromCart, updateQuantity, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};