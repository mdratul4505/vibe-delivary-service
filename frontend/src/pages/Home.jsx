import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const features = [
  {
    title: "Real-time tracking",
    description:
      "See parcel location updates instantly as the delivery moves through the route.",
    icon: "🚚",
  },
  {
    title: "Smart driver management",
    description:
      "Assign and monitor deliveries with clean driver workflows and job updates.",
    icon: "🧭",
  },
  {
    title: "Secure delivery",
    description:
      "Fast, insured shipping with automated notifications and proof of delivery.",
    icon: "🔒",
  },
];

const Home = () => {
  return (
    <section className="space-y-12">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_0.8fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <span className="inline-flex rounded-full bg-cyan-500/15 px-4 py-2 text-sm text-cyan-200">
            Launching modern parcel delivery operations
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Build trusted delivery journeys for every shipment.
          </h1>
          <p className="max-w-2xl text-slate-300">
            Vube Delivery helps customers, drivers, and admins manage every
            package with fast tracking, secure pickup, and clear handoff
            workflows.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/place-order" className="btn btn-primary btn-lg">
              Place a shipment
            </Link>
            <Link
              to="/track"
              className="btn btn-outline btn-accent btn-lg text-white"
            >
              Track parcel
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8 shadow-glow"
        >
          <div className="space-y-6 text-slate-200">
            <div className="rounded-3xl bg-slate-950/90 p-6 ring-1 ring-slate-700">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">
                Featured metrics
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-900 p-5">
                  <p className="text-sm text-slate-400">Daily deliveries</p>
                  <p className="mt-2 text-3xl font-semibold text-white">136</p>
                </div>
                <div className="rounded-3xl bg-slate-900 p-5">
                  <p className="text-sm text-slate-400">Success rate</p>
                  <p className="mt-2 text-3xl font-semibold text-white">97%</p>
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-cyan-500/10 p-5">
                <p className="text-sm text-cyan-200">Fast gateway</p>
                <p className="mt-3 text-lg font-semibold text-white">
                  Instant route planning
                </p>
              </div>
              <div className="rounded-3xl bg-slate-900 p-5">
                <p className="text-sm text-slate-400">Trusted by teams</p>
                <p className="mt-3 text-lg font-semibold text-white">
                  Secure handoffs every time
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <motion.article
            key={feature.title}
            whileHover={{ y: -6 }}
            className="rounded-[1.75rem] border border-slate-800 bg-slate-900/90 p-6 shadow-glow"
          >
            <div className="text-4xl">{feature.icon}</div>
            <h2 className="mt-5 text-xl font-semibold text-white">
              {feature.title}
            </h2>
            <p className="mt-3 text-slate-400">{feature.description}</p>
          </motion.article>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="grid gap-6 rounded-[2rem] border border-slate-800 bg-slate-900/80 p-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-white">
              Designed for every delivery team
            </h2>
            <p className="mt-2 max-w-2xl text-slate-400">
              Customers, drivers, and admins all get tailored workflows in one
              modern parcel delivery portal.
            </p>
          </div>
          <Link to="/register" className="btn btn-secondary btn-md">
            Start with a free demo
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default Home;
