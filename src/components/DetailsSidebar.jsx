import { XMarkIcon } from "@heroicons/react/24/solid";
import { useProducts } from "../context/ProductsContext";

const DetailsSidebar = () => {
  const { detailsSidebarOpen, closeDetails, selectedProduct } = useProducts();

  if (!selectedProduct) return null;

  return (
    <div
      className={`fixed top-16 right-0 bottom-0
        bg-white shadow-lg z-50 p-4 border border-black rounded-l-lg 
        overflow-y-auto transform transition-transform duration-300
        w-full sm:w-80 md:w-80 lg:w-96
        ${detailsSidebarOpen ? "translate-x-0" : "translate-x-full"}`}
    >
      <div className="flex justify-between items-center mb-4 pb-2 ">
        <h2 className="font-semibold text-lg">Details</h2>
        <button onClick={closeDetails}>
          <XMarkIcon className="w-6 h-6 text-black" />
        </button>
      </div>

      <div className="flex justify-center mb-4">
        <img
          src={selectedProduct.images?.[0] || selectedProduct.image}
          alt={selectedProduct.title}
          className="w-48 sm:w-56 md:w-64 h-48 sm:h-56 md:h-64 object-cover rounded"
        />
      </div>

      <p className="text-center font-semibold text-black mb-2 text-2xl">
        ${selectedProduct.price}
      </p>

      <h3 className="text-center font-medium mb-2">{selectedProduct.title}</h3>

      <p className="text-sm text-center">{selectedProduct.description}</p>
    </div>
  );
};

export default DetailsSidebar;