import { useDispatch } from 'react-redux';
import { setCategory, setSort } from '../features/products/productsSlice';

export default function FilterBar() {
  const dispatch = useDispatch();

  return (
    <div className="flex gap-3 flex-wrap">
      <select
        aria-label="Filter by category"
        className="border p-2 rounded"
        onChange={(e) => dispatch(setCategory(e.target.value))}
      >
        <option value="all">All Categories</option>
        <option value="men's clothing">Men</option>
        <option value="women's clothing">Women</option>
        <option value="electronics">Electronics</option>
        <option value="jewelery">Jewelery</option>
      </select>

      <select
        aria-label="Sort by price"
        className="border p-2 rounded"
        onChange={(e) => dispatch(setSort(e.target.value))}
      >
        <option value="none">Sort by Price</option>
        <option value="low">Low → High</option>
        <option value="high">High → Low</option>
      </select>
    </div>
  );
}
