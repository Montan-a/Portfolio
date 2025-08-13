import React from "react";
import { Terminal } from "lucide-react";

interface SkillCardProps {
  icon: React.ReactNode;
  title: string;
  skills: string[];
}

const SkillCard = ({ icon, title, skills }: SkillCardProps) => {
  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-blue-500/50 transform hover:-translate-y-2 transition-all duration-300">
      <div className="flex items-center mb-4">
        {icon}
        <h3 className="text-xl font-bold text-white ml-4">{title}</h3>
      </div>
      <ul className="space-y-2">
        {skills.map((skill, index) => (
          <li key={index} className="flex items-center text-gray-300">
            <Terminal className="h-4 w-4 mr-2 text-blue-400" />
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillCard;
