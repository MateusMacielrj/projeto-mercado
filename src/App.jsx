import React, { useState, useMemo } from "react";
import { productsData } from "./Componentes/Dados/products";
import ProductCard from "./Componentes/Card/card";
import ProductDetails from "./Componentes/Details/details";

export default function App() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  // Filtra produtos com base na busca
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const exact = productsData.filter((p) => p.name.toLowerCase() === q);
    if (exact.length) return exact;
    return productsData.filter((p) => p.name.toLowerCase().includes(q));
  }, [query]);

  // Lista de nomes disponíveis (gerado automaticamente)
  const availableNames = productsData.map((p) => p.name);

  // Função de limpar (campo + seleção)
  const handleClear = () => {
    setQuery("");
    setSelected(null);
  };

  return (
    <div className="container">
      <header>
        <h1>GuiaDigital Supermercado</h1>
        <p>Busque por um produto específico — exemplo: "picanha"</p>

        {/* Campo de busca */}
        <div className="search-area">
          <input
            type="text"
            placeholder="Digite o nome do produto..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(null);
            }}
          />
          <button onClick={handleClear}>Limpar</button>
        </div>
      </header>

      {/* Conteúdo principal */}
      <main>
        {/* ===== Lista de Produtos Disponíveis ===== */}
        <aside className="available-products">
          <h3>Produtos Disponíveis</h3>
          <ul>
            {availableNames.map((item, index) => (
              <li key={index} onClick={() => setQuery(item)}>
                {item}
              </li>
            ))}
          </ul>
        </aside>

        {/* ===== Resultados ===== */}
        <section className="results">
          <h2>Resultados</h2>

          {query === "" ? (
            <p className="hint">Comece digitando o nome de um produto.</p>
          ) : filtered.length === 0 ? (
            <p className="no-results">Nenhum produto encontrado.</p>
          ) : (
            <div className="grid">
              {filtered.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onClick={() => setSelected(p)}
                />
              ))}
            </div>
          )}
        </section>

        {/* ===== Painel de Detalhes ===== */}
        <aside className="details">
          <ProductDetails
            product={selected ?? (filtered.length === 1 ? filtered[0] : null)}
            onClear={handleClear}
          />
        </aside>
      </main>
    </div>
  );
}
