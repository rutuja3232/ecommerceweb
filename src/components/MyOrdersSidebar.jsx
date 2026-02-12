import { XMarkIcon } from "@heroicons/react/24/solid";
import { useProducts } from "../context/ProductsContext";
import { useNavigate } from "react-router-dom";

const MyOrdersSidebar = () => {
  const {
    cart,
    ordersSidebarOpen,
    closeOrders,
    removeFromCart,
    increaseQty,
    decreaseQty,
    checkout,
  } = useProducts();

  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  return (
    <div className={`fixed top-16 right-0 bottom-0
        bg-white shadow-lg z-50 p-4 border border-black rounded-l-lg 
        transform transition-transform duration-300
        w-full sm:w-80 md:w-80 lg:w-96
        ${ordersSidebarOpen ? "translate-x-0" : "translate-x-full"}`}>

      <div className="flex justify-between items-center mb-4 border-b border-gray-300 pb-6">
        <h2 className="text-lg font-semibold">My Orders</h2>
        <button onClick={closeOrders}>
          <XMarkIcon className="w-6 h-6" />
        </button>
      </div>

      <div className="flex flex-col gap-4 overflow-y-auto" style={{ maxHeight: "calc(100% - 128px)" }}>
        {cart.map((item) => (
          <div key={item.id} className="flex items-center gap-3 border-b border-gray-300 pb-3">
            <img src={item.images?.[0]} className="w-20 h-20 object-cover rounded-md" alt={item.title} />
            <div className="flex-1 flex flex-col justify-center">
              <p className="text-sm">{item.title}</p>
              <p className="text-lg font-semibold text-black">${item.price}</p>
              <div className="flex items-center gap-2 mt-2">
                <button onClick={() => decreaseQty(item.id)} className="w-6 h-6 rounded bg-red-200 flex items-center justify-center text-sm">-</button>
                <span className="w-6 h-6 rounded bg-gray-300 flex items-center justify-center text-sm">{item.qty}</span>
                <button onClick={() => increaseQty(item.id)} className="w-6 h-6 rounded bg-green-200 flex items-center justify-center text-sm">+</button>
              </div>
            </div>
            <button onClick={() => removeFromCart(item.id)}>
              <XMarkIcon className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        ))}
      </div>

      <div className="absolute bottom-0 left-0 w-full sm:w-80 md:w-80 lg:w-96 bg-white border-t p-4 flex flex-col gap-2">
        <div className="flex justify-between font-semibold">
          <span>Total</span>
          <span>${totalPrice}</span>
        </div>
       <button
  type="button"
  className="w-full bg-black text-white py-2 rounded"
  onClick={() => {
    const newOrder = checkout();  // returns the order
    if (!newOrder) return;        // do nothing if cart is empty
    closeOrders();                // close the sidebar
    openOrderDetails(newOrder);   // set selectedOrder in context
    navigate("/my-orders");       // navigate to MyOrders page
  }}
>
  Checkout
</button>
      </div>
    </div>
  );
};

export default MyOrdersSidebar;