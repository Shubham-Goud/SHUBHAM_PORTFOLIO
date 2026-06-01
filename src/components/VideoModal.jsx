import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';

function VideoModal({ open, onClose, src }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="glass relative w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 shadow-neon"
            initial={{ y: 20, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 20, scale: 0.98 }}
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 z-20 rounded-full bg-slate-900/80 p-3 text-slate-100 transition hover:bg-slate-800"
            >
              <FaTimes />
            </button>
            <video className="w-full" controls src={src}>
              Your browser does not support the video tag.
            </video>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default VideoModal;
