import React from "react";
import { Link } from "react-router-dom";
import "./ProductCard.css";

// product example
// {
//     "id": 1,
//     "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
//     "price": 109.95,
//     "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
//     "category": "men's clothing",
//     "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
//     "rating": {
//       "rate": 3.9,
//       "count": 120
//     }
//   },
function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <img
        src={product.image}
        alt={product.title}
        className="product-card-image"
      />
      <div className="product-card-content">
        <div className="product-card-category">{product.category}</div>
        <h3 className="product-card-title">{product.title}</h3>
        <p className="product-card-description">
          {product.description.substring(0, 80)}...
        </p>
        <div className="product-card-price">${product.price}</div>
        <div className="product-card-rating">
          <span className="star">★</span>
          <span>{product.rating.rate}</span>
          <span className="rating-count">({product.rating.count} reviews)</span>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
