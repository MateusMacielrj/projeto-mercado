import React from "react";

export default function ProductCard({ product, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <div className="icon" style={{ background: product.color }}>
        {product.icon}
      </div>
      <div className="info">
        <h3>{product.name}</h3>
        <p className="price">{product.price}</p>
        <p className="location">{product.location}</p>
      </div>
    </div>
  );
}
