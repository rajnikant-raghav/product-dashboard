import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../features/products/productsThunks";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import ProductCard from "../components/ProductCard";
import { selectFilteredProducts } from "../utils/selectFilteredProducts";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";

const ProductList = () => {
  const dispatch = useDispatch();
  const products = useSelector(selectFilteredProducts);
  const { status } = useSelector((state) => state.products);
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleRetry = () => {
    dispatch(fetchProducts());
  };
  return (
    <main className="p-4">
      {/* Search & Filter Section */}
      <section className="flex justify-center mb-4 space-x-3">
        <SearchBar />
        <FilterBar />
      </section>

      {/*  Product Grid */}
      {status === "loading" ? (
        <Loading />
      ) : status === "failed" ? (
        <ErrorMessage onRetry={handleRetry} />
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
      )}
    </main>
  );
};

export default ProductList;
