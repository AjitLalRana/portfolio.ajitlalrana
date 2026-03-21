import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

const Landing = () => {
  const videoRef = useRef(null);
  const videoContainerRef = useRef(null);
  gsap.registerPlugin(ScrollTrigger);
  useGSAP(() => {
    gsap.to(videoContainerRef.current, {
      scrollTrigger: {
        trigger: videoContainerRef.current,
        pin: true,
      },
    });
    gsap.to(videoRef.current, {
      y: "45%",
      scale: 0.9,
      rotate: 360,
      scrollTrigger: {
        trigger: videoRef.current,
        start: "top-30%",
        end: "bottom -10%",
        toggleActions: "play pause resume reset",
        scrub: 3,
      },
    });
  });
  return (
    <>
      <motion.div
        ref={videoContainerRef}
        data-scroll
        data-scroll-container
        data-scroll-speed="-.9"
        className=" w-full h-full "
      >
        <div className="w-full h-screen relative">
          <div className="video absolute  w-full h-screen  bg-[#D2D2D2] overflow-hidden ">
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              src="./cube.mp4"
              className="h-full  w-auto absolute -top-[55%] left-[50%] -translate-x-[50%] scale-150 rotate-180"
            ></video>
          </div>
          <div className="w-full h-full  absolute flex flex-col items-center justify-center gap-16 bg-amber-500/10   overflow-hidden rounded-b-2xl  ">
            <div className=" w-[80%] md:pt-40">
              <span className=" font-[font2] text-4xl tracking-wider">
                Hi, I'm
              </span>
              <h1 className=" sm:text-8xl lg:text-9xl text-7xl font-bold  text-white font-[Neue]">
                AJIT Lal RANA
              </h1>
              <div className="w-full text-right sm:w-[80%] h-12 sm:h-24 bg-amber-200/40 shadow-[inset_0_4px_12px_rgba(255,255,255,0.3)] backdrop-blur-lg flex flex-col  justify-center items-end px-2 sm:px-5 gap-9 rounded-l-full ">
                <h2 className=" font-[font2] p-2 text-neutral-950 tracking-wider  text-xl sm:text-4xl">
                  A full-stack
                </h2>
                <h2 className="font-[Neue] text-6xl sm:text-7xl lg:text-9xl leading-6">
                  Developer.
                </h2>
              </div>
            </div>
            <div className="w-[80%] h-auto flex items-center justify-between px-5 md:py-10 gap-5 rounded-3xl flex-wrap md:flex-nowrap">
              <div className="font-[Neue] w-[60vw] font-extralight text-3xl flex items-center justify-start hover:cursor-pointer">
                <div className="group w-auto py-2 transition-all duration-700 ease-out hover:bg-slate-950 hover:text-white bg-orange-300/40 shadow-[inset_0_4px_12px_rgba(255,255,255,0.3)] backdrop-blur-lg rounded-full  flex items-center justify-between gap-3 px-3">
                  <div className="h-[3rem] flex items-center justify-center font-[Neue] text-[17px] md:text-[1.5rem] p-2 ">
                    Get in touch
                  </div>
                  <div className="h-[3rem] w-[3rem] transition-all duration-700 ease-out  group-hover:w-[3rem] group-hover:md:w-[4rem]  bg-slate-950/80 rounded-full overflow-hidden ">
                    <video
                      autoPlay
                      loop
                      muted
                      src="./blinking_eye.webm"
                      className="w-full"
                    ></video>
                  </div>
                </div>
              </div>
              <div className="font-[font4] p-2 md:px-15  font-bold text-xl sm:text-3xl text-white tracking-widest ">
                “I build{" "}
                <span
                  style={{ WebkitTextStroke: "0.2px black" }}
                  className="font-[Neue] text-amber-200/20 tracking-tight"
                >
                  RESPONSiVE
                </span>
                , user-friendly websites with clean design, smooth animations,
                and{" "}
                <span className="font-[Neue] md:text-4xl text-slate-900 tracking-tight uppercase">
                  scalable backend
                </span>{" "}
                solutions.”
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </>
    //style={{ WebkitTextStroke: "1px black" }}
  );
};

export default Landing;
