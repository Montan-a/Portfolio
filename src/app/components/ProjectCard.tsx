interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  liveLink?: string;
  repoLink?: string;
}

import { Code, Github, FileText } from "lucide-react";
export const ProjectCard = ({
  title,
  description,
  tech,
  liveLink,
  repoLink,
}: ProjectCardProps) => (
  <div className="bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col h-full hover:shadow-cyan-500/50 transform hover:-translate-y-2 transition-all duration-300">
    <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
    <p className="text-gray-400 mb-4 flex-grow">{description}</p>
    <div className="mb-4">
      <p className="text-sm text-gray-300 font-semibold mb-2">
        Technologies Used:
      </p>
      <div className="flex flex-wrap gap-2">
        {tech.map((t, i) => (
          <span
            key={i}
            className="bg-gray-700 text-blue-300 text-xs font-mono px-2 py-1 rounded-full"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
    <div className="mt-auto flex space-x-4">
      {liveLink && (
        <a
          href={liveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center transition-colors"
        >
          Live Demo <Code className="ml-2 h-4 w-4" />
        </a>
      )}
      {repoLink && (
        <a
          href={repoLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center transition-colors"
        >
          GitHub Repo <Github className="ml-2 h-4 w-4" />
        </a>
      )}
    </div>
  </div>
);
