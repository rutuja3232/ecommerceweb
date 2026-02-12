import { createContext, useContext, useState, useEffect } from "react";
import { getAllProducts } from "../services/productService";

const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
const [detailsSidebarOpen, setDetailsSidebarOpen] = useState(false);
const [selectedProduct, setSelectedProduct] = useState(null);
const [orders, setOrders] = useState([]);
const [cart, setCart] = useState([]);
const [ordersSidebarOpen, setOrdersSidebarOpen] = useState(false);
const [selectedOrder, setSelectedOrder] = useState(null);

const openOrderDetails = (order) => setSelectedOrder(order);
const closeOrderDetails = () => setSelectedOrder(null);
const openDetails = (product) => {
  setSelectedProduct(product);
  setDetailsSidebarOpen(true);
};
const closeDetails = () => setDetailsSidebarOpen(false);
const openOrders = () => setOrdersSidebarOpen(true);
const closeOrders = () => setOrdersSidebarOpen(false);

const addToCart = (product) => {
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    setCart(
      cart.map((item) =>
        item.id === product.id
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  } else {
    setCart([...cart, { ...product, qty: 1 }]);
  }
};

const checkout = () => {
  if (cart.length === 0) return null;

  const newOrder = {
    id: Date.now(), 
    date: new Date().toISOString(),
    items: [...cart],
    total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
  };

  setOrders([newOrder, ...orders]); 
  setCart([]); 
  setSelectedOrder(newOrder);
  return newOrder; // ✅ return the new order
};
const removeFromCart = (id) => {
  setCart(cart.filter((item) => item.id !== id));
};

const increaseQty = (id) => {
  setCart(
    cart.map((item) =>
      item.id === id
        ? { ...item, qty: item.qty + 1 }
        : item
    )
  );
};

const decreaseQty = (id) => {
  setCart(
    cart.map((item) =>
      item.id === id && item.qty > 1
        ? { ...item, qty: item.qty - 1 }
        : item
    )
  );
};
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getAllProducts(); 
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <ProductsContext.Provider value={{ products, loading, error, detailsSidebarOpen, openDetails, closeDetails, selectedProduct, cart, addToCart, removeFromCart, increaseQty, decreaseQty, ordersSidebarOpen, openOrders, closeOrders, checkout, orders,selectedOrder, openOrderDetails, closeOrderDetails }}>
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = () => useContext(ProductsContext);