import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext.jsx";
import { deliveries } from "../data/mockData.js";

const CustomerDashboard = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className={`rounded-[2rem] border p-8 shadow-glow ${
          isDark
            ? "border-slate-800 bg-slate-900/90"
            : "border-gray-200 bg-white shadow-lg"
        }`}
      >
        <h1 className={`text-3xl font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
          Customer dashboard
        </h1>
        <p className={`mt-3 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
          Manage your shipments and track deliveries from a single dashboard.
        </p>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row">
          <Link to="/place-order" className="btn btn-primary">
            Place new order
          </Link>
          <Link to="/track" className={`btn btn-outline btn-accent ${isDark ? "text-white" : ""}`}>
            Track a parcel
          </Link>
        </div>
      </motion.div>

      <section className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className={`text-2xl font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
              Active deliveries
            </h2>
            <p className={isDark ? "text-slate-400" : "text-slate-600"}>
              Monitor each shipment’s current status and estimated arrival.
            </p>
          </div>
          <span className={`rounded-full px-4 py-2 text-sm ${
            isDark ? "bg-slate-800 text-cyan-200" : "bg-gray-200 text-cyan-700"
          }`}>
            3 shipments
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {deliveries.map((delivery) => (
            <motion.article
              key={delivery.id}
              whileHover={{ y: -6 }}
              className={`rounded-[1.75rem] border p-6 ${
                isDark
                  ? "border-slate-800 bg-slate-950/90"
                  : "border-gray-200 bg-white shadow-lg"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className={`text-sm uppercase tracking-[0.24em] ${isDark ? "text-cyan-300" : "text-cyan-600"}`}>
                    {delivery.id}
                  </p>
                  <h3 className={`mt-3 text-xl font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>
                    {delivery.title}
                  </h3>
                </div>
                <span className={`rounded-full px-3 py-1 text-sm ${
                  isDark ? "bg-slate-800 text-slate-300" : "bg-gray-200 text-slate-700"
                }`}>
                  {delivery.status}
                </span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className={`rounded-3xl p-4 ${isDark ? "bg-slate-900" : "bg-gray-50"}`}>
                  <p className={`text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>Origin</p>
                  <p className={`mt-2 ${isDark ? "text-white" : "text-slate-900"}`}>{delivery.origin}</p>
                </div>
                <div className={`rounded-3xl p-4 ${isDark ? "bg-slate-900" : "bg-gray-50"}`}>
                  <p className={`text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>Destination</p>
                  <p className={`mt-2 ${isDark ? "text-white" : "text-slate-900"}`}>{delivery.destination}</p>
                </div>
              </div>
              <div className={`mt-5 rounded-3xl p-4 ${isDark ? "bg-slate-900" : "bg-gray-50"}`}>
                <div className={`flex items-center justify-between text-sm ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                  <span>ETA</span>
                  <span>{delivery.eta}</span>
                </div>
                <div className={`mt-3 h-2 overflow-hidden rounded-full ${isDark ? "bg-slate-800" : "bg-gray-200"}`}>
                  <div
                    className="h-full rounded-full bg-cyan-400"
                    style={{ width: `${delivery.progress}%` }}
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CustomerDashboard;
