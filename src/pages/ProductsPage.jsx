import { useState } from "react";
import { useParams } from "react-router-dom";
import { useProducts } from "../context/ProductsContext";
import ProductCard from "../components/ProductCard";
const ProductsPage = () => {
  const { categoryName } = useParams();
  const { products, loading, error } = useProducts();
  const [search, setSearch] = useState("");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  const categoryFiltered =
    !categoryName || categoryName === "all"
      ? products
      : products.filter(
        (product) =>
          product.category.name.toLowerCase() === categoryName
      );

  const filteredProducts = categoryFiltered.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className=" text-center mb-4 mt-4">
        Products
      </h1>

      <div className="flex justify-center mb-8">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search a product"
          className="w-full max-w-xs h-15 border px-4 rounded-md focus:outline-none"
        />
      </div>

      <div className="px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;