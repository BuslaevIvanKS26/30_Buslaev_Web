import React, { useState } from "react";
import { useAppStore } from "../store";
import type { Product } from "../types";

const ProductList: React.FC = () => {
  const { products, favorites, addFavorite, removeFavorite, isLoading } =
    useAppStore();
  const [searchTerm, setSearchTerm] = useState("");

  const handleToggleFavorite = (id: number) => {
    if (favorites.includes(id)) {
      removeFavorite(id);
    } else {
      addFavorite(id);
    }
  };

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (isLoading && products.length === 0) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Загрузка...</p>
      </div>
    );
  }

  return (
    <section className="section active">
      <h1>Товары (DummyJSON API)</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Поиск товаров..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid">
        {filteredProducts.map((product: Product) => (
          <div key={product.id} className="product-card">
            <button
              onClick={() => handleToggleFavorite(product.id)}
              className="fav-btn"
            >
              {favorites.includes(product.id)
                ? "Удалить из избранного"
                : "Добавить в избранное"}
            </button>
            <div className="product-thumb">
              {product.thumbnail ? (
                <img src={product.thumbnail} alt={product.title} />
              ) : (
                <div className="no-image">📦</div>
              )}
            </div>
            <div className="info">
              <h3>{product.title}</h3>
              <p className="price">${product.price}</p>
              <p>
                <strong>Категория:</strong> {product.category}
              </p>
              <p>
                <strong>Рейтинг:</strong> {product.rating}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductList;
