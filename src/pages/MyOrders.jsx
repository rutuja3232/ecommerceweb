import { ShoppingCartIcon } from "@heroicons/react/24/solid";
import { useProducts } from "../context/ProductsContext";
import { CalendarIcon } from "@heroicons/react/24/solid";

const MyOrders = () => {
  const { orders, selectedOrder, openOrderDetails, closeOrderDetails } = useProducts();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.getMonth() + 1; 
    const year = date.getFullYear();
    return `${day}:${month}:${year}`;
  };

  // --- Show selected order details ---
  if (selectedOrder) {
    return (
      <div className="min-h-screen pt-10 flex justify-center">
        <div className="w-full max-w-xs">
          <div className="relative mb-4">
            <button
              onClick={closeOrderDetails}  // <-- fix here
              className="absolute left-0 text-base"
            >
              {"<"}
            </button>
            <h2 className="text-base font-normal text-center">Product</h2>
          </div>

          {selectedOrder.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 border border-gray-200 rounded-md px-4 py-2 mb-2"
            >
              <img
                src={item.images?.[0]}
                alt={item.title}
                className="w-20 h-20 object-cover rounded-md"
              />
              <div className="flex-1">
                <p className="text-sm">{item.title}</p>
                <p className="text-lg font-semibold">${item.price}</p>
                <div className="w-7 h-7 bg-gray-200 rounded flex items-center justify-center text-sm mt-1">
                  {item.qty}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --- Show list of orders ---
  if (orders.length === 0) {
    return (
      <div className="min-h-screen pt-24 flex justify-center">
        <div className="w-full max-w-xs text-center text-gray-500">
          No orders found
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-10 flex justify-center">
      <div className="w-full max-w-xs">
        <h2 className="text-base font-normal text-center mb-4">My Orders</h2>

        <div className="flex flex-col gap-2">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex justify-between items-center border border-gray-200 rounded-md p-4 cursor-pointer"
              onClick={() => openOrderDetails(order)}  // <-- fix here
            >
              <div>
                <div className="flex items-center gap-1">
                  <CalendarIcon className="w-5 h-5" />
                  <span className="text-sm">{formatDate(order.date)}</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <ShoppingCartIcon className="w-5 h-5" />
                  <span className="text-sm">{order.items.length}</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="font-bold text-lg">${order.total}</span>
                <span className="text-lg">{">"}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyOrders;