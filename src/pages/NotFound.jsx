import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // Or "next/link" for Next.js

const NotFound = () => {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white px-4">
      {/* Animated Glitch/Float Effect for the 404 */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-[25vw] font-black leading-none tracking-tighter text-orange-700 select-none"
      >
        404
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="text-center"
      >
        <h2 className="text-2xl md:text-4xl font-bold mb-4">
          LOST IN SPACE?
        </h2>
        <p className="text-zinc-400 max-w-md mx-auto mb-8 text-lg">
          The page you're looking for has vanished into the void. 
          Don't worry, even the best explorers get lost sometimes.
        </p>

        {/* Call to Action */}
        <Link to="/">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-orange-700 text-white font-bold rounded-full hover:bg-orange-600 transition-colors"
          >
            TAKE ME HOME
          </motion.button>
        </Link>
      </motion.div>

      {/* Subtle Background Decoration */}
      <div className="absolute inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-900/20 blur-[120px] rounded-full" />
      </div>
    </div>
  );
};

export default NotFound;