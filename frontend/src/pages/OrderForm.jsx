import { motion } from "framer-motion";
import { useState } from "react";

const OrderForm = () => {
  const [form, setForm] = useState({
    pickup: "",
    dropoff: "",
    packageType: "Standard",
    recipient: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-glow"
      >
        <h1 className="text-3xl font-semibold text-white">Place a new order</h1>
        <p className="mt-3 text-slate-400">
          Enter shipment details and request a pickup from your location.
        </p>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="grid gap-6 rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8"
      >
        <label className="space-y-2 text-sm text-slate-300">
          Pickup location
          <input
            value={form.pickup}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, pickup: e.target.value }))
            }
            required
            className="input input-bordered w-full bg-slate-900 text-white"
            placeholder="123 Market Street, San Francisco"
          />
        </label>

        <label className="space-y-2 text-sm text-slate-300">
          Dropoff location
          <input
            value={form.dropoff}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, dropoff: e.target.value }))
            }
            required
            className="input input-bordered w-full bg-slate-900 text-white"
            placeholder="456 Mission Avenue, Oakland"
          />
        </label>

        <div className="grid gap-6 md:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-300">
            Recipient name
            <input
              value={form.recipient}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, recipient: e.target.value }))
              }
              required
              className="input input-bordered w-full bg-slate-900 text-white"
              placeholder="Sam Taylor"
            />
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Package type
            <select
              value={form.packageType}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, packageType: e.target.value }))
              }
              className="select select-bordered w-full bg-slate-900 text-white"
            >
              <option>Standard</option>
              <option>Express</option>
              <option>Overnight</option>
            </select>
          </label>
        </div>

        <button type="submit" className="btn btn-primary w-full">
          Request pickup
        </button>

        {submitted && (
          <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-5 text-emerald-100">
            <p className="font-medium">Order request submitted.</p>
            <p className="mt-2 text-sm text-slate-200">
              We will assign a driver and notify you when pickup is scheduled.
            </p>
          </div>
        )}
      </motion.form>
    </div>
  );
};

export default OrderForm;
