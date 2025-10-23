import React from "react";

export default function ProductDetails({ product, onClear }) {
  if (!product) {
    return (
      <div className="detail placeholder">
        <h3>Nenhum produto selecionado</h3>
        <p>Busque um produto ou clique em um resultado para ver detalhes.</p>
      </div>
    );
  }

  return (
    <div className="detail">
      {/* Banner do produto */}
      <div className="banner" style={{ background: product.color }}>
        <span className="big-icon">{product.icon}</span>
      </div>

      <h2>{product.name}</h2>
      <p className="price">{product.price}</p>
      <p className="loc">
        <strong>Localização:</strong> {product.location}
      </p>
      <p className="desc">{product.description}</p>

      {/* Botão “Limpar” (substitui o “Fechar”) */}
      <button className="close-btn" onClick={onClear}>
        Limpar
      </button>
    </div>
  );
}
