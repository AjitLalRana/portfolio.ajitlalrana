import React from "react";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";
import About from "../components/About";
import KnownTechnologies from "../components/KnownTechnologies";
import CardSwap, { Card } from "../bits/CardSwap";

const Firstpage = () => {
  return (
    <div className="w-full relative overflow-hidden">
      <div className="w-full  bg-zinc-950">
        <About />
        

        <KnownTechnologies />
      </div>
    </div>
  );
};

export default Firstpage;
