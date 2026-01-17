import React from "react";
import ProductCard from "../components/ProductCard";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
const Favorites = () => {
  const navigate = useNavigate();
  const favorites = useSelector((state) => state.favorites);
  return (
    <div className="mt-4">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-sm text-blue-600 hover:underline"
      >
        ← Back
      </button>
      <h1 className="text-2xl font-semibold text-center mb-4">Favorite Products</h1>
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {favorites.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </div>
  );
};

export default Favorites;
