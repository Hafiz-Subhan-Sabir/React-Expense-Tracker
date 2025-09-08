import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLog = () => {
    if (user) {
      localStorage.removeItem("expenses");
      logout();
      navigate("/login", {replace: true});
    } else {
      navigate("/login", {replace: true});
    }
  };
  return (
    <div className="w-full bg-blue-600 text-white px-6 py-3 shadow-md">
      <nav className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Expense Tracker</h1>
        <div className="flex gap-4">
          <Link to="/" className="hover:underline">
            Home
          </Link>
          <Link to="/about" className="hover:underline">
            About
          </Link>
          <Link to="/contact" className="hover:underline">
            Contact
          </Link>
            {user ? (
                <button
                onClick={handleLog}
                className="rounded bg-red-300 hover:bg-red-600 cursor-pointer px-3 py-1 hover:text-white"
                >
                Logout
                </button>
            ) : (
                <button
                onClick={handleLog}
                className="rounded bg-green-300 hover:bg-green-600 cursor-pointer px-3 py-1 hover:text-white"
                >
                Login
                </button>
            )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;


