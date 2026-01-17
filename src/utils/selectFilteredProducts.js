export const selectFilteredProducts = (status) => {
  let products = status.products.items;
  const { sort, search, category } = status.products;
  if (search) {
    products = products.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (category !== "all") {
    products = products.filter((item) => item.category === category);
  }

  if (sort === "low") {
    products = [...products].sort((a, b) => a.price - b.price);
  }
  if (sort === "high") {
    products = [...products].sort((a, b) => b.price - a.price);
  }
  return products;
};
