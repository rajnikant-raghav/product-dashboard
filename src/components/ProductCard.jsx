import { useNavigate } from "react-router-dom";
import {
  setFavorites,
  removeFavorite,
} from "../features/favorites/favoritesSlice";
import { useSelector, useDispatch } from "react-redux";
export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites);
  const navigate = useNavigate();
  const toggleFavorite = (product) => {
    if (isFavorite) {
      dispatch(removeFavorite(product.id));
    } else {
      dispatch(setFavorites(product));
    }
  };
  const isFavorite = favorites.some((item) => item.id === product.id);
  return (
    <article
      className="relative border rounded-lg p-3 w-70 shadow-sm hover:shadow-md transition"
      aria-label={product.title}
    >
      {/* Favorite Button */}
      <button
        className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition"
        aria-label={`Add ${product.title} to favorites`}
        onClick={() => toggleFavorite(product)}
      >
        {isFavorite ? (
          <i style={{ color: "red" }} class="fa-solid fa-heart"></i>
        ) : (
          <i class="fa-regular fa-heart"></i>
        )}
      </button>

      <img
        src={product.image}
        alt={product.title}
        className="h-24 w-full object-contain"
      />

      <h2 className="text-sm font-medium mt-2 line-clamp-2">{product.title}</h2>

      <p className="text-sm font-semibold mt-1">${product.price}</p>

      <div className="flex gap-2 mt-3">
        <button
          className="flex-1 text-xs bg-blue-600 text-white py-1 rounded hover:bg-blue-700"
          aria-label={`Buy ${product.title}`}
        >
          Buy
        </button>

        <button
          className="flex-1 text-xs border border-gray-300 py-1 rounded hover:bg-gray-100"
          aria-label={`View details of ${product.title}`}
          onClick={() => navigate(`/product/${product.id}`)}
        >
          Details
        </button>
      </div>
    </article>
  );
}
