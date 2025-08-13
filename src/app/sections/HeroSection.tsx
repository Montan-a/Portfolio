"use client";

import React from "react";
import { handleNavClick } from "../components/utils/HandleNavClick";

const HeroSection = () => {
  return (
    <section id="home" className="bg-gray-900 text-white py-20 md:py-32">
      <div className="container mx-auto text-center px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
          Montana Shaw
        </h1>
        <p className="text-xl md:text-2xl text-blue-400 font-light mb-8">
          Aspiring Cybersecurity Professional & Ethical Hacker
        </p>
        <p className="max-w-3xl mx-auto text-gray-300 mb-10">
          Passionate about protecting digital infrastructure and uncovering
          vulnerabilities to build a more secure future.
        </p>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("contact");
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 duration-300 inline-block"
        >
          Get In Touch
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
