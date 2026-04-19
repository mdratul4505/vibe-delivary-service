import { useTheme } from "../context/ThemeContext.jsx";

const Footer = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <footer
      className={`border-t px-4 py-8 transition-colors duration-300 sm:px-6 lg:px-8 ${
        isDark
          ? "border-slate-800 bg-slate-950/95 text-slate-400"
          : "border-gray-200 bg-gray-50/95 text-slate-600"
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm sm:flex-row sm:justify-between">
        <p>
          © 2026 Vube Delivery Service. Built for fast and secure parcel
          delivery.
        </p>
        <p>Designed with React, Tailwind, DaisyUI, and Framer Motion.</p>
      </div>
    </footer>
  );
};

export default Footer;
