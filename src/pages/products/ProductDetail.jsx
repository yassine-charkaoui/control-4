import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import useFetch from "../../services/useFetch";
import "./ProductDetail.css";

function ProductDetail() {
  const { id } = useParams();

  const {
    data: product,
    loading,
    error,
  } = useFetch(`https://fakestoreapi.com/products/${id}`);
  console.log(product);
  const navigate = useNavigate();
  if (loading)
    return (
      <div className="product-detail-loading">
        <div className="loading-spinner"></div>
      </div>
    );
  if (error)
    return <div className="product-detail-error">❌ Error loading product</div>;
  if (!product) return null;

  return (
    <div className="product-detail-container">
      <div className="product-detail-wrapper">
        <div className="product-detail-grid">
          <div className="product-detail-image-container">
            <img
              src={product.image}
              alt={product.title}
              className="product-detail-image"
            />
          </div>
          <div className="product-detail-info">
            <div className="product-detail-category">{product.category}</div>
            <h1 className="product-detail-title">{product.title}</h1>
            <div className="product-detail-price">${product.price}</div>
            <div className="product-detail-rating">
              <span className="rating-stars">★ {product.rating.rate}</span>
              <span className="rating-count">
                ({product.rating.count} reviews)
              </span>
            </div>
            <p className="product-detail-description">{product.description}</p>
            <div
              className={`product-detail-stock ${product.rating.count < 50 ? "low-stock" : ""}`}
            >
              📦 {product.rating.count} in stock
            </div>
            <div className="product-detail-actions">
              <button className="go-back-btn" onClick={() => navigate(-1)}>
                ← Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
