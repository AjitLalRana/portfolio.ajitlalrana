import { motion } from "framer-motion";
import React from "react";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { IoIosArrowRoundUp } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import CardSwap, { Card } from "../bits/CardSwap";
import KnownTechnologies from "./KnownTechnologies";
import TechStackMarquee from "./TechStackMarquee";

const About = () => {
  return (
    <div
      data-scroll
      data-scroll-container
      data-scroll-speed=".1"
      className="about z-10 w-screen   md:-mt-20 pt-40 pr-2   sm:pt-90 sm:gap-10   bg-black  rounded-tl-4xl rounded-tr-4xl text-amber-50 flex flex-col justify-between"
    >
      <div className="w-full h-auto sm:text-xl">
        <h1
          className="text-2xl md:text-5xl p-5 leading-tight
    sm:p-5 sm:font-normal"
        >
          I'm a full-stack developer for forward-thinking businesses that need
          to <span className=" font-semibold">launch products</span>,{" "}
          <span className=" font-semibold">automate systems</span>,{" "}
          <span className=" font-semibold">simplify complex ideas</span>, and{" "}
          <span className=" font-semibold">grow faster online</span>.
        </h1>
      </div>
      <div
        className="flex gap-8 pt-3 w-full text-wrap rounded-4xl shadow-neutral-600
        sm:h-[60vh] sm:pl-10 
      "
      >
        <h1
          className="text-2xl pt-10 w-[30%] text-[1.5rem] hidden
         sm:block sm:text-wrap sm:w-[20vw] sm:text-3xl"
        >
          What you can aspect :
        </h1>
        <p
          className="text-[.9rem] w-[70%] h-[100%] text-wrap p-5 
        sm:w-[50vw] sm:text-2xl"
        >
          I partner with ambitious founders and growing businesses building
          modern digital products — from scalable SaaS platforms to automation
          systems and AI-powered applications. With a strong foundation in
          backend architecture and interactive frontend design, I turn complex
          ideas into fast, reliable, and future-ready solutions.
        </p>
        <div className="flex items-center justify-center h-full">
          <div className="w-[1px] h-[90%] bg-zinc-900 "></div>
        </div>
        <div className=" flex flex-col gap-12 justify-center  items-center pt-8 pb-8">
          <a href="https://www.linkedin.com/in/ajit-lal-rana/">
            <div className="text-4xl cursor-pointer">
              <FaLinkedin />
            </div>
          </a>
          <a href="https://github.com/AjitLalRana">
            <div className="text-4xl cursor-pointer">
              <FaGithub />
            </div>
          </a>
          <a href="https://www.instagram.com/ajitlalrana/">
            <div className="text-4xl cursor-pointer">
              <FaInstagram />
            </div>
          </a>
        </div>
      </div>

      <TechStackMarquee />

      <div
        className="w-full min-h-screen bg-orange-100
                rounded-tl-4xl rounded-tr-4xl 
                grid grid-cols-1 lg:grid-cols-2 z-99 -mt-6 sm:-mt-16"
      >
        {/* ================= LEFT SIDE (CTA Section) ================= */}
        <div
          className="relative flex flex-col items-start justify-between gap-4  
                  px-6 py-16 md:py-24"
        >
          <Link to={"/projects"} className="relative group w-full max-w-md">
            <div className="group w-auto py-2 transition-all duration-700 ease-out text-black hover:bg-slate-950 hover:text-white bg-orange-300/40 shadow-[inset_0_4px_12px_rgba(255,255,255,0.3)] backdrop-blur-lg rounded-full  flex items-center justify-between gap-3 px-3">
              <div className="h-[3rem] flex items-center justify-center font-[Neue] text-[17px] md:text-[1.5rem] p-2 ">
                View Projects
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
          </Link>
          <h1 className="text-black">Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem, aperiam tempore cum porro eos minus illo ex perspiciatis corporis minima?</h1>
        </div>

        {/* ================= RIGHT SIDE (Cards Section) ================= */}
        <div
          className="relative flex items-center justify-center 
                  px-4 py-16 -mt-40 md:py-24"
        >
          <div className="w-full max-w-md md:max-w-lg">
            <CardSwap
              cardDistance={50}
              verticalDistance={60}
              delay={4000}
              pauseOnHover={true}
            >
              <Card
                className="bg-[url('/probg-2.jpg')] 
                         bg-cover bg-center 
                         rounded-xl overflow-hidden"
              >
                <div className="bg-black/60 p-6 h-full">
                  <h3 className="text-white text-lg font-semibold">
                    Featured Project
                  </h3>
                  <p className="text-neutral-300 text-sm mt-2">
                    Real-world MERN app with authentication and dashboard.
                  </p>
                </div>
              </Card>

              <Card
                className="bg-[url('/Dodge-Challenger.jpg')] 
                         bg-cover bg-center 
                         rounded-xl overflow-hidden"
              >
                <div className="bg-black/60 p-6 h-full">
                  <h3 className="text-white text-lg font-semibold">
                    UI Experiment
                  </h3>
                  <p className="text-neutral-300 text-sm mt-2">
                    Motion-heavy landing page built with GSAP & React.
                  </p>
                </div>
              </Card>

              <Card
                className="bg-[url('/bg-1.jpg')] 
                         bg-cover bg-center 
                         rounded-xl overflow-hidden"
              >
                <div className="bg-black/60 p-6 h-full">
                  <h3 className="text-white text-lg font-semibold">
                    Backend System
                  </h3>
                  <p className="text-neutral-300 text-sm mt-2">
                    REST API with JWT auth & role-based authorization.
                  </p>
                </div>
              </Card>
            </CardSwap>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
