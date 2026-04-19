import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import Logo from "./Logo.jsx";

const activeClass = "text-cyan-500 border-b-2 border-cyan-400";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        isDark
          ? "border-slate-800 bg-slate-950/95"
          : "border-gray-200 bg-white/95"
      } backdrop-blur-xl`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className={`flex items-center gap-3 text-lg font-semibold ${isDark ? "text-white" : "text-slate-900"}`}
        >
          <Logo className="w-10 h-10" />
          <span className="hidden sm:block">Vube Delivery</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? activeClass
                : isDark
                  ? "text-slate-300 hover:text-white"
                  : "text-slate-600 hover:text-slate-900"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/track"
            className={({ isActive }) =>
              isActive
                ? activeClass
                : isDark
                  ? "text-slate-300 hover:text-white"
                  : "text-slate-600 hover:text-slate-900"
            }
          >
            Track
          </NavLink>
          <NavLink
            to="/place-order"
            className={({ isActive }) =>
              isActive
                ? activeClass
                : isDark
                  ? "text-slate-300 hover:text-white"
                  : "text-slate-600 hover:text-slate-900"
            }
          >
            Order
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="btn btn-sm btn-ghost"
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          {user ? (
            <>
              <Link
                to={
                  user.role === 'admin' ? '/admin' :
                  user.role === 'driver' ? '/driver' : '/customer'
                }
                className={`btn btn-sm btn-outline btn-primary mr-2 ${
                  isDark ? 'border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-slate-900' : ''
                }`}
              >
                Dashboard
              </Link>
              <span
                className={`hidden rounded-full px-3 py-1 text-sm sm:inline-block ${
                  isDark
                    ? "bg-slate-800 text-slate-200"
                    : "bg-gray-200 text-slate-700"
                }`}
              >
                {user.name}
              </span>
              <button
                onClick={logout}
                className="btn btn-sm btn-outline btn-info"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-sm btn-primary">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
