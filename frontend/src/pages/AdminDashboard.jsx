import { motion } from "framer-motion";
import { stats } from "../data/mockData.js";

const cards = [
  {
    label: "Customers",
    value: stats.customers,
    accent: "bg-cyan-400/10 text-cyan-100",
  },
  {
    label: "Drivers",
    value: stats.drivers,
    accent: "bg-violet-400/10 text-violet-100",
  },
  {
    label: "Packages today",
    value: stats.packagesToday,
    accent: "bg-emerald-400/10 text-emerald-100",
  },
  {
    label: "Success rate",
    value: `${stats.deliverySuccess}%`,
    accent: "bg-amber-400/10 text-amber-100",
  },
];

const AdminDashboard = () => {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-glow"
      >
        <h1 className="text-3xl font-semibold text-white">Admin dashboard</h1>
        <p className="mt-3 text-slate-400">
          Monitor delivery performance and keep your operations running
          smoothly.
        </p>
      </motion.div>

      <div className="grid gap-5 lg:grid-cols-4">
        {cards.map((card) => (
          <motion.div
            key={card.label}
            whileHover={{ y: -6 }}
            className={`rounded-[1.75rem] border border-slate-800 p-6 ${card.accent}`}
          >
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
              {card.label}
            </p>
            <p className="mt-4 text-4xl font-semibold text-white">
              {card.value}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-6">
        <h2 className="text-2xl font-semibold text-white">
          Operations snapshot
        </h2>
        <p className="mt-3 text-slate-400">
          Track daily orders, active drivers, and system availability at a
          glance.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-900 p-5 text-slate-200">
            <p className="text-sm text-slate-400">Order pipeline</p>
            <p className="mt-3 text-xl font-semibold">Stable — 136 active</p>
          </div>
          <div className="rounded-3xl bg-slate-900 p-5 text-slate-200">
            <p className="text-sm text-slate-400">Driver availability</p>
            <p className="mt-3 text-xl font-semibold">74 online</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
