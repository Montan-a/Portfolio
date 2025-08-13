import { Server } from "lucide-react";
import { ProjectCard } from "../components/ProjectCard";

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          <Server className="inline-block h-8 w-8 mr-2 text-blue-400" />{" "}
          Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProjectCard
            title="Network Intrusion Detection System"
            description="A Python-based NIDS that captures and analyzes network traffic in real-time to detect suspicious activities like port scanning and malware signatures using Scapy."
            tech={["Python", "Scapy", "Pandas", "Socket"]}
            repoLink="https://github.com/yourusername/nids-project"
          />
          <ProjectCard
            title="Secure Web Application"
            description="Developed a full-stack web application with a focus on security, implementing measures against XSS, SQL Injection, and CSRF. Includes secure user authentication and role-based access control."
            tech={[
              "Node.js",
              "Express",
              "React",
              "PostgreSQL",
              "JWT",
              "bcrypt",
            ]}
            liveLink="#"
            repoLink="https://github.com/yourusername/secure-webapp"
          />
          <ProjectCard
            title="Automated Vulnerability Scanner"
            description="A script that automates the process of scanning web applications for common vulnerabilities (e.g., outdated libraries, misconfigured headers) and generates a detailed report."
            tech={["Python", "Requests", "BeautifulSoup"]}
            repoLink="https://github.com/yourusername/vuln-scanner"
          />
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
