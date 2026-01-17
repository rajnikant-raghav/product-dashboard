import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setSearch } from "../features/products/productsSlice";
import { useDebounce } from "../hooks/useDebounce";
export default function SearchBar() {
  const [searchQuery, setSearchQuery] = useState("");
  const dispatch = useDispatch();
  const debouncedQuery = useDebounce(searchQuery, 500);
  useEffect(() => {
    dispatch(setSearch(debouncedQuery));
  }, [debouncedQuery, dispatch]);
  return (
    <input
      type="text"
      placeholder="Search products..."
      aria-label="Search products"
      className="border p-2 rounded w-[500px]"
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  );
}
