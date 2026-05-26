import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import axios from 'axios';
import './Cart.css';

const Cart = () => {
  const { cartItems, cart, removeFromCart, updateQuantity, fetchCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Vider le panier (supprime tous les items un par un)
  const clearCart = async () => {
    if (!cartItems || cartItems.length === 0) return;
    setLoading(true);
    try {
      for (const item of cartItems) {
        await removeFromCart(item.id);
      }
      await fetchCart();
      setSuccess('Panier vidé.');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Erreur lors du vidage du panier.');
    } finally {
      setLoading(false);
    }
  };

  // Valider la commande
  const createOrder = async () => {
    setLoading(true);
    setError('');
    try {
      await axios.post('/api/cart/checkout');
      await fetchCart();
      setSuccess('Commande validée avec succès !');
      setTimeout(() => setSuccess(''), 4000);
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur lors de la validation de la commande.');
    } finally {
      setLoading(false);
    }
  };

  // Calculer le total selon la structure réelle du CartContext
  // cart.items (backend) ou cartItems (local/invité)
  const items = cart?.items || cartItems || [];

  if (items.length === 0) {
    return (
      <div className="cart-container">
        <h2 className="cart-title">🛒 Panier</h2>
        {success && <div className="cart-success">{success}</div>}
        <div className="cart-empty">
          Votre panier est vide. 😢<br />
          <small>Commencez à ajouter des produits !</small>
        </div>
      </div>
    );
  }

  const total = items.reduce((sum, item) => {
    const price = item.product?.price ?? item.price ?? 0;
    const qty = item.quantity ?? item.quantite ?? 1;
    return sum + price * qty;
  }, 0);

  return (
    <div className="cart-container">
      <h2 className="cart-title">🛒 Panier</h2>

      {error && <div className="cart-error">{error}</div>}
      {success && <div className="cart-success">{success}</div>}

      <ul className="cart-lines">
        {items.map(item => {
          const price = item.product?.price ?? item.price ?? 0;
          const qty = item.quantity ?? item.quantite ?? 1;
          const name = item.product?.name ?? item.name ?? 'Produit';

          return (
            <li key={item.id} className="cart-line">
              <div className="line-info">
                <div className="line-product-name">{name}</div>
                <div className="line-details">
                  <span className="line-quantity">
                    Quantité:{' '}
                    <button
                      onClick={() => updateQuantity(item.id, qty - 1)}
                      disabled={loading || qty <= 1}
                      style={{ margin: '0 4px', padding: '0 6px' }}
                    >
                      −
                    </button>
                    <strong>{qty}</strong>
                    <button
                      onClick={() => updateQuantity(item.id, qty + 1)}
                      disabled={loading}
                      style={{ margin: '0 4px', padding: '0 6px' }}
                    >
                      +
                    </button>
                  </span>
                  <span>Prix unitaire : <strong>{price} €</strong></span>
                  <span className="line-price">
                    Sous-total : <strong>{(price * qty).toFixed(2)} €</strong>
                  </span>
                </div>
              </div>
              <div className="line-actions">
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                  disabled={loading}
                >
                  🗑️ Supprimer
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="cart-summary">
        <div className="total-line">
          <span className="total-label">Total :</span>
          <span className="total-amount">{total.toFixed(2)} €</span>
        </div>
      </div>

      <div className="cart-actions">
        <button
          className="validate-order-btn"
          onClick={createOrder}
          disabled={loading}
        >
          {loading ? '⏳ Traitement...' : '✅ Valider la commande'}
        </button>
        <button
          className="reset-btn"
          onClick={clearCart}
          disabled={loading}
          style={{ marginTop: '10px', background: '#ff6b6b', color: 'white' }}
        >
          🔄 Vider le panier
        </button>
      </div>
    </div>
  );
};

export default Cart;