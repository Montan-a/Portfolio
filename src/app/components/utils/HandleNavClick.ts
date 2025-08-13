"use client";
import { useState } from "react";

export const handleNavClick = (section: string) => {
  const [activeSection, setActiveSection] = useState("home");
  setActiveSection(section);
  document.getElementById(section)?.scrollIntoView({
    behavior: "smooth",
  });
};
