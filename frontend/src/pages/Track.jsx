import { useState } from "react";
import { motion } from "framer-motion";
import { deliveries } from "../data/mockData.js";

const Track = () => {
  const [trackingId, setTrackingId] = useState("");
  const [result, setResult] = useState(null);

  const handleSearch = (event) => {
    event.preventDefault();
    const found = deliveries.find(
      (item) => item.id.toLowerCase() === trackingId.toLowerCase(),
    );
    setResult(found || { missing: true, id: trackingId });
  };

  return (
    <div className="space-y-10">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-glow"
      >
        <h1 className="text-3xl font-semibold text-white">Track your parcel</h1>
        <p className="mt-3 text-slate-400">
          Enter your tracking ID to see the current status of your shipment.
        </p>

        <form
          onSubmit={handleSearch}
          className="mt-8 flex flex-col gap-4 sm:flex-row"
        >
          <input
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            placeholder="Example: VUBE-1842"
            className="input input-bordered w-full bg-slate-950 text-white"
          />
          <button type="submit" className="btn btn-primary w-full sm:w-auto">
            Search
          </button>
        </form>
      </motion.div>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8"
        >
          {result.missing ? (
            <div className="text-center text-slate-300">
              <p className="text-lg">No parcel found for {result.id}</p>
              <p className="mt-2 text-sm text-slate-500">
                Check the tracking code and try again.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl bg-slate-900 p-6">
                <p className="text-sm text-slate-400">Tracking</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">
                  {result.id}
                </h2>
                <p className="mt-2 text-slate-300">{result.title}</p>
              </div>
              <div className="space-y-4">
                <div className="rounded-3xl bg-slate-900 p-6">
                  <p className="text-sm text-slate-400">Status</p>
                  <p className="mt-2 text-xl font-semibold text-white">
                    {result.status}
                  </p>
                </div>
                <div className="rounded-3xl bg-slate-900 p-6">
                  <p className="text-sm text-slate-400">ETA</p>
                  <p className="mt-2 text-xl font-semibold text-white">
                    {result.eta}
                  </p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default Track;
