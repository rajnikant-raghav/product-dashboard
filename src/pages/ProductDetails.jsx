import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFavorite,
  setFavorites,
} from "../features/favorites/favoritesSlice";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const favorites = useSelector((state) => state.favorites);

  const dispatch = useDispatch();

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      if (!res.ok) throw new Error("Failed to fetch product");
      const data = await res.json();
      setProduct(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchProduct();
  }, [id]);
  const isFavorite = favorites.some((item) => item.id === product?.id);
  const toggleFavorite = (product) => {
    if (isFavorite) {
      dispatch(removeFavorite(product.id));
    } else {
      dispatch(setFavorites(product));
    }
  };

  if (loading) return <Loading />;

  if (error) return <ErrorMessage onRetry={fetchProduct} />;

  return (
    <section className="max-w-5xl mx-auto p-6 shadow-2xs">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-sm text-blue-600 hover:underline"
      >
        ← Back
      </button>

      <div className="grid md:grid-cols-2 gap-8">
        <img
          src={product.image}
          alt={product.title}
          className="h-80 mx-auto object-contain"
        />

        <div>
          <h1 className="text-xl font-semibold">{product.title}</h1>
          <p className="text-gray-600 mt-2">{product.description}</p>

          <p className="text-2xl font-bold mt-4">${product.price}</p>

          <p className="text-sm mt-2">
            Category:{" "}
            <span className="font-medium capitalize">{product.category}</span>
          </p>

          <div className="flex gap-3 mt-6">
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Buy Now
            </button>

            <button className="border px-4 py-2 rounded hover:bg-gray-100">
              Add to Cart
            </button>
            <button
              className="border px-4 py-2 rounded hover:bg-red-500 border-red-500"
              style={
                isFavorite ? { backgroundColor: "red", color: "white" } : {}
              }
              onClick={() => toggleFavorite(product)}
            >
              {isFavorite ? "Remove From Favorite" : "Add to Favorite"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
