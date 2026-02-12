import { PlusIcon, CheckIcon } from "@heroicons/react/24/solid";
import { useProducts } from "../context/ProductsContext";

const ProductCard = ({ product }) => {
  const { openDetails, addToCart, openOrders, cart } = useProducts();
  const imageUrl =
    product.images?.[0] || product.image || "https://via.placeholder.com/400";
  const isInCart = cart.some((item) => item.id === product.id);

  return (
    <div className="w-full max-w-[280px] sm:max-w-sm md:max-w-md mx-auto cursor-pointer">
      {/* IMAGE + BUTTON */}
      <div className="relative rounded-xl overflow-hidden">
        <img
          src={imageUrl}
          alt={product.title}
          className="w-full h-44 sm:h-36 md:h-44 lg:h-48 object-cover"
          onClick={() => openDetails(product)}
        />

        {/* CATEGORY LABEL */}
        {product.category && (
          <span className="absolute bottom-2 left-2 bg-gray-200 bg-opacity-60 text-xs px-2 py-1 rounded-md">
            {product.category.name || product.category}
          </span>
        )}

        {/* ADD BUTTON */}
        <button
          onClick={() => {
            if (!isInCart) { // ✅ only add if not in cart
              addToCart(product);
              openOrders();
            }
          }}
          className={`absolute top-2 right-2 w-4 h-4 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition
    ${isInCart ? "bg-black" : "bg-white shadow"}`}
        >
          {isInCart ? (
            <CheckIcon className="w-4 h-4 text-white" />
          ) : (
            <PlusIcon className="w-4 h-4 text-black" />
          )}
        </button>
      </div>

      {/* NAME + PRICE */}
      <div className="mt-3 flex items-start justify-between">
        <p className="text-sm ">{product.title}</p>
        <p className="text-lg font-semibold text-black">${product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;