import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NotFound = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto max-w-xl rounded-[2rem] border border-slate-800 bg-slate-900/90 p-10 text-center shadow-glow"
    >
      <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
        Page not found
      </p>
      <h1 className="mt-4 text-4xl font-semibold text-white">404</h1>
      <p className="mt-4 text-slate-400">
        The page you were looking for does not exist, or the link is broken.
      </p>
      <Link to="/" className="mt-8 inline-flex btn btn-primary">
        Return home
      </Link>
    </motion.section>
  );
};

export default NotFound;
