import { Shield } from "lucide-react";
import React from "react";
import NavLink from "../components/NavLink";

const Header = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50 shadow-md">
      <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <Shield className="h-8 w-8 text-blue-500" />
          <span className="text-xl font-bold text-white ml-2">
            CyberSec Portfolio
          </span>
        </div>
        <div className="hidden md:flex space-x-2">
          <NavLink section="home">Home</NavLink>
          <NavLink section="about">About</NavLink>
          <NavLink section="skills">Skills</NavLink>
          <NavLink section="projects">Projects</NavLink>
          <NavLink section="certifications">Certifications</NavLink>
          <NavLink section="contact">Contact</NavLink>
        </div>
        <div className="md:hidden">{/* Mobile menu can be added here */}</div>
      </nav>
    </header>
  );
};

export default Header;
