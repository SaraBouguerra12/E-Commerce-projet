import axios from 'axios';

// ✅ Bug 3 corrigé : on utilise uniquement /api/cart (nouveau système JWT).
// L'ancien système /api/paniers (session HTTP) est abandonné.
// withCredentials=true n'est plus nécessaire : l'auth passe par le header Authorization JWT.

class CartService {
  // Récupère le panier de l'utilisateur connecté
  getCart() {
    return axios.get('/api/cart');
  }

  // Ajoute un produit au panier
  addToCart(productId, quantity = 1) {
    return axios.post(`/api/cart/add/${productId}?quantity=${quantity}`);
  }

  // Supprime un item du panier par son id
  removeFromCart(itemId) {
    return axios.delete(`/api/cart/remove/${itemId}`);
  }

  // Met à jour la quantité d'un item
  updateQuantity(itemId, quantity) {
    return axios.put(`/api/cart/update/${itemId}?quantity=${quantity}`);
  }

  // Valide la commande depuis le panier
  checkout() {
    return axios.post('/api/cart/checkout');
  }
}

const cartService = new CartService();
export default cartService;