import { motion } from "framer-motion";
import { jobs } from "../data/mockData.js";

const DriverDashboard = () => {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-glow"
      >
        <h1 className="text-3xl font-semibold text-white">Driver dashboard</h1>
        <p className="mt-3 text-slate-400">
          View your next pickups and update delivery progress from here.
        </p>
      </motion.div>

      <section className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-white">Assigned jobs</h2>
            <p className="text-slate-400">
              Keep the route moving with clear pickup and dropoff details.
            </p>
          </div>
          <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-cyan-200">
            {jobs.length} jobs
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {jobs.map((job) => (
            <motion.article
              key={job.id}
              whileHover={{ y: -6 }}
              className="rounded-[1.75rem] border border-slate-800 bg-slate-950/90 p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">
                    {job.id}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-white">
                    {job.pickup} → {job.dropoff}
                  </h3>
                </div>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300">
                  {job.status}
                </span>
              </div>
              <div className="mt-5 space-y-4 text-slate-400">
                <div>
                  <p className="text-sm">Pickup</p>
                  <p className="text-white">{job.pickup}</p>
                </div>
                <div>
                  <p className="text-sm">Dropoff</p>
                  <p className="text-white">{job.dropoff}</p>
                </div>
                <div>
                  <p className="text-sm">Scheduled</p>
                  <p className="text-white">{job.scheduled}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DriverDashboard;
