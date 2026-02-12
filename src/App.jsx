import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProductsPage from "./pages/ProductsPage";
import MyOrdersPage from "./pages/MyOrders";
import MyAccount from "./pages/MyAccount";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import { useAuth } from "./context/AuthContext";
import { ProductsProvider } from "./context/ProductsContext";
import DetailsSidebar from "./components/DetailsSidebar";
import MyOrdersSidebar from "./components/MyOrdersSidebar";

function App() {
  const { user } = useAuth();

  return (
    <Router>
      <ProductsProvider>
        {user && <Navbar />}

        <div className={`${user ? "pt-16" : "pt-20"} px-4 md:px-8 max-w-7xl mx-auto`}>
          <Routes>
            <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
            <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/" />} />

            <Route path="/" element={user ? <ProductsPage /> : <Navigate to="/login" />} />
            <Route path="/category/:categoryName" element={user ? <ProductsPage /> : <Navigate to="/login" />} />
            <Route path="/my-account" element={user ? <MyAccount /> : <Navigate to="/login" />} />
            <Route path="/my-orders" element={user ? <MyOrdersPage /> : <Navigate to="/login" />} />

            <Route path="*" element={user ? <Navigate to="/" /> : <Navigate to="/login" />} />
          </Routes>
        </div>

        <DetailsSidebar />
        <MyOrdersSidebar />
      </ProductsProvider>
    </Router>
  );
}

export default App;