import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { ShoppingCartIcon, UserIcon } from "@heroicons/react/24/solid";
import { useProducts } from "../context/ProductsContext";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { cart } = useProducts();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [openAccount, setOpenAccount] = useState(false);

  const categories = [
    { name: "All", path: "/" },
    { name: "Clothes", path: "/category/clothes" },
    { name: "Electronics", path: "/category/electronics" },
    { name: "Furniture", path: "/category/furniture" },
    { name: "Toys", path: "/category/toys" },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      console.error("Failed to logout:", err.message);
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-white shadow-sm z-50">
      <div className="h-16 flex justify-between items-center px-4">

        <div className="flex items-center gap-6">
          <NavLink to="/" className="hidden md:block text-xl font-semibold">
            Shopi
          </NavLink>

          <ul className="flex gap-4 text-sm overflow-x-auto">
            {categories.map((cat) => (
              <li key={cat.name}>
                <NavLink
                  to={cat.path}
                  className={({ isActive }) =>
                    isActive ? "underline" : "hover:underline"
                  }
                >
                  {cat.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center text-sm gap-4 relative">

          <div className="hidden md:flex items-center gap-6">
            {user && <span>{user.email}</span>}

            <NavLink
              to="/my-orders"
              className={({ isActive }) =>
                isActive ? "underline" : "hover:underline"
              }
            >
              My Orders
            </NavLink>

            <NavLink
              to="/my-account"
              className={({ isActive }) =>
                isActive ? "underline" : "hover:underline"
              }
            >
              My Account
            </NavLink>

            <div className="flex items-center gap-1">
              <ShoppingCartIcon className="w-6 h-6 text-black" />
              <span>{cart.length}</span>
            </div>

            {user && (
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Logout
              </button>
            )}
          </div>

          <div className="md:hidden">
            <UserIcon
              className="w-7 h-7 text-black cursor-pointer"
              onClick={() => setOpenAccount(!openAccount)}
            />

            {openAccount && (
              <div className="absolute right-0 mt-3 w-44 bg-white shadow-md border rounded-md p-3 flex flex-col gap-2">
                {user && <span>{user.email}</span>}

                <NavLink
                  to="/my-orders"
                  onClick={() => setOpenAccount(false)}
                  className="hover:underline"
                >
                  My Orders
                </NavLink>

                <NavLink
                  to="/my-account"
                  onClick={() => setOpenAccount(false)}
                  className="hover:underline"
                >
                  My Account
                </NavLink>

                <div className="flex items-center gap-2">
                  <ShoppingCartIcon className="w-5 h-5 text-black" />
                  <span>{cart.length}</span>
                </div>

                {user && (
                  <button
                    onClick={() => {
                      handleLogout();
                      setOpenAccount(false);
                    }}
                    className="mt-2 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Logout
                  </button>
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;