import React from "react";
import { User } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          <User className="inline-block h-8 w-8 mr-2 text-blue-400" /> About Me
        </h2>
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/3 text-center">
            <img
              src="https://placehold.co/400x400/1F2937/7DD3FC?text=JD"
              alt="Jane Doe"
              className="rounded-full w-64 h-64 mx-auto border-4 border-blue-500 shadow-lg"
            />
          </div>
          <div className="md:w-2/3 text-gray-300 space-y-4 text-lg">
            <p>
              Hello! I'm a dedicated and curious cybersecurity student with a
              strong foundation in computer science and a fervent interest in
              network security, ethical hacking, and digital forensics. My
              journey into cybersecurity began with a fascination for how
              systems work and, more importantly, how they can be broken and
              secured.
            </p>
            <p>
              I thrive on challenges and am constantly expanding my knowledge
              through hands-on projects, CTF competitions, and pursuing
              industry-standard certifications. My goal is to leverage my skills
              to protect organizations from cyber threats and contribute to a
              safer digital world.
            </p>
            <p>
              When I'm not exploring security vulnerabilities or writing
              scripts, I enjoy contributing to open-source projects and
              participating in local tech meetups.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
