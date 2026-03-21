import React from "react";
import { Link } from "react-router-dom";
import { AiOutlineHome } from "react-icons/ai";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { BsFileEarmarkText } from "react-icons/bs";
import { LuPhoneCall } from "react-icons/lu";
import { BsGrid } from "react-icons/bs";
import { FiFolder } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const BottomNav = () => {
  const navigate = useNavigate();


  return (
    <div
      className="fixed w-full bottom-4  flex items-center justify-center
                     z-99999"
    >
      <div
        className="w-[95%] sm:w-[340px] bg-black backdrop-blur-lg  shadow-xs shadow-[#D2D2D2]
                    rounded-full px-6 py-3
                    flex items-center justify-center gap-5 sm:gap-6
                    border border-white/10 shadow-lg"
      >
        <Link
          to="/"
          className="text-white text-xl hover:text-green-300 transition"
        >
          <AiOutlineHome />
        </Link>

        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white text-xl hover:text-green-300 transition"
        >
          <FiGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/ajit-lal-rana/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white text-xl hover:text-green-300 transition"
        >
          <FiLinkedin />
        </a>

        <button onClick={() => navigate(-1)} className="text-white text-xl hover:text-red-400 transition">
          <RxCross2 />
        </button>

        <Link
          to={'/projects'}
          className="text-white text-xl hover:text-green-300 transition"
        >
          <FiFolder />
        </Link>

        <a
  href="mailto:ajitr5146@gmail.com"
  className="text-white text-xl hover:text-green-300 transition"
>
  <FiMail />
</a>

        <a
          href="#contact"
          className="text-white text-xl hover:text-green-300 transition"
        >
          <LuPhoneCall />
        </a>
      </div>
    </div>
  );
};

export default BottomNav;

