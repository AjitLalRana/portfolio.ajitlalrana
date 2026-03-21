import { motion } from "framer-motion";
import React from "react";

const Marquee = ({
  text = "WE ARE AWESOME.",
  speed = 16, // Increased for a smoother feel at large scale
  className = "font-[Neue]",
}) => {
  return (
    <motion.div
      data-scroll
      data-scroll-container
      data-scroll-speed=".5"
      className={`w-full -mt-5 pt-10 absolute z-99 overflow-hidden bg-orange-700 
      rounded-tl-3xl rounded-tr-2xl flex ${className}`}
    >
      <motion.div
        className="flex items-center justify-center whitespace-nowrap flex-nowrap"
        animate={{ x: ["0%", "-50%"] }} // Moves half the total width
        transition={{
          ease: "linear",
          duration: speed,
          repeat: Infinity,
        }}
      >
        {/* We use multiple copies so that as the first half slides out, 
           the second half looks identical, creating a seamless loop.
        */}
        <div className="h-[4rem] w-[4rem]   absolute -bottom-5 transition-all duration-700 ease-out bg-slate-950/80 rounded-full overflow-hidden">
          <video
            autoPlay
            loop
            muted
            src="./blinking_eye.webm"
            className="w-full"
          ></video>
        </div>
        <h1 className="text-[100px] md:text-[16vw] font-bold tracking-tighter leading-none pr-20">
          {text}
        </h1>
        <h1 className="text-[100px] md:text-[16vw] font-bold tracking-tighter leading-none pr-20">
          {text}
        </h1>
      </motion.div>
    </motion.div>
  );
};

export default Marquee;
