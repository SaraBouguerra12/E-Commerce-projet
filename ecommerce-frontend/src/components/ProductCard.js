import React, { useState } from "react";
import { useCart } from "../contexts/CartContext";
import "./ProductCard.css";

function ProductCard({ product }) {
  const [imageError, setImageError] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
  console.log('🛒 Clic bouton - product:', product.name);
  console.log('🛒 addToCart existe ?', typeof addToCart);
  
  if (typeof addToCart === 'function') {
    addToCart(product.id);
    console.log('✅ Ajouté !');
  } else {
    console.error('❌ addToCart n\'est pas une fonction');
  }
};

  const imageUrl = product.image && !imageError
    ? product.image
    : '/placeholder.svg';
    
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img
          src={imageUrl} 
          alt={product.name}
          onError={(e) => {
            setImageError(true);
            e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'%3E%3Crect width='300' height='200' fill='%23e8e8e8'/%3E%3Ccircle cx='150' cy='75' r='35' fill='%23bbb'/%3E%3C/svg%3E";
          }}
        /> 
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <div className="product-price">{product.price} €</div>
        <div className="product-supplier">
          {product.supplier?.name || 'Non spécifié'}
        </div>
        <div className="product-category">
          {product.category?.name || 'Non spécifié'}
        </div>
      </div>
      <div className="product-actions">
        <button 
          className="add-to-cart-btn" 
          onClick={handleAddToCart}
        >
          🛒 Ajouter au panier
        </button>
      </div>
    </div>
  );
}

export default ProductCard;