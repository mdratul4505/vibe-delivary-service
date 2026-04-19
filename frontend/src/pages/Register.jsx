import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

const Register = () => {
  const { register, loginWithGoogle, error } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const isDark = theme === "dark";

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await register(form.email, form.password, form.name);
    if (result.success) {
      // Redirect to customer dashboard for new users
      navigate('/customer');
    }
  };

  const handleGoogleSignIn = async () => {
    const result = await loginWithGoogle();
    if (result.success) {
      // Redirect to customer dashboard for Google users
      navigate('/customer');
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`mx-auto max-w-2xl rounded-[2rem] border p-10 shadow-glow ${
        isDark
          ? "border-slate-800 bg-slate-900/90"
          : "border-gray-200 bg-white shadow-lg"
      }`}
    >
      <div className="space-y-4 text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-cyan-500">
          Get started
        </p>
        <h1
          className={`text-3xl font-semibold ${isDark ? "text-white" : "text-slate-900"}`}
        >
          Create your account
        </h1>
        <p className={isDark ? "text-slate-400" : "text-slate-600"}>
          Sign up to manage shipments, track parcels, and review delivery
          history.
        </p>
      </div>

      <div className="mt-8">
        <button
          onClick={handleGoogleSignIn}
          className={`btn w-full mb-6 ${
            isDark
              ? "btn-outline border-slate-600 text-slate-300 hover:bg-slate-800"
              : "btn-outline border-gray-300 text-slate-700 hover:bg-gray-50"
          }`}
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Continue with Google
        </button>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div
              className={`w-full border-t ${isDark ? "border-slate-600" : "border-gray-300"}`}
            ></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span
              className={`px-2 ${isDark ? "bg-slate-900 text-slate-400" : "bg-white text-slate-500"}`}
            >
              Or create account with email
            </span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <label className="block">
          <span
            className={`text-sm ${isDark ? "text-slate-300" : "text-slate-700"}`}
          >
            Full name
          </span>
          <input
            type="text"
            value={form.name}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, name: e.target.value }))
            }
            required
            className={`input input-bordered w-full ${
              isDark ? "bg-slate-950 text-white" : "bg-gray-50 text-slate-900"
            }`}
            placeholder="Alex Carter"
          />
        </label>

        <label className="block">
          <span
            className={`text-sm ${isDark ? "text-slate-300" : "text-slate-700"}`}
          >
            Email
          </span>
          <input
            type="email"
            value={form.email}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, email: e.target.value }))
            }
            required
            className={`input input-bordered w-full ${
              isDark ? "bg-slate-950 text-white" : "bg-gray-50 text-slate-900"
            }`}
            placeholder="name@example.com"
          />
        </label>

        <label className="block">
          <span
            className={`text-sm ${isDark ? "text-slate-300" : "text-slate-700"}`}
          >
            Password
          </span>
          <input
            type="password"
            value={form.password}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, password: e.target.value }))
            }
            required
            className={`input input-bordered w-full ${
              isDark ? "bg-slate-950 text-white" : "bg-gray-50 text-slate-900"
            }`}
            placeholder="Create a password"
          />
        </label>

        {error && <p className="text-sm text-rose-500">{error}</p>}

        <button type="submit" className="btn btn-secondary w-full">
          Create account
        </button>
      </form>

      <p
        className={`mt-6 text-center text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}
      >
        Already onboard?{" "}
        <Link to="/login" className="text-cyan-500 hover:text-cyan-600">
          Sign in
        </Link>
      </p>
    </motion.section>
  );
};

export default Register;
