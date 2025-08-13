"use client";

import React, { useEffect, useState } from "react";

const NavLink = ({
  section,
  children,
}: {
  section: string;
  children: React.ReactNode;
}) => {
  const [activeSection, setActiveSection] = useState("home");
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");

      let currentSection = "home";

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (
          rect.top <= window.innerHeight / 2 &&
          rect.bottom >= window.innerHeight / 2
        ) {
          currentSection = section.id;
        }
      });
      console.log("Current Section:", currentSection);

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const handleNavClick = (section: string) => {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({
      behavior: "smooth",
    });
  };
  return (
    <button
      onClick={() => handleNavClick(section)}
      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
        activeSection === section
          ? "bg-blue-600 text-white"
          : "text-gray-300 hover:bg-gray-700 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
};

export default NavLink;
