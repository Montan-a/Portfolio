import { Mail, Linkedin, Github } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-8">
          <Mail className="inline-block h-8 w-8 mr-2 text-blue-400" /> Let's
          Connect
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-10">
          I'm always open to discussing new opportunities, projects, or just
          chatting about cybersecurity. Feel free to reach out!
        </p>
        <div className="flex justify-center space-x-6">
          <a
            href="mailto:jane.doe@email.com"
            className="text-gray-300 hover:text-blue-400 transition-colors duration-300 flex flex-col items-center gap-2"
          >
            <Mail className="h-10 w-10" />
            <span className="text-sm">Email</span>
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-blue-400 transition-colors duration-300 flex flex-col items-center gap-2"
          >
            <Linkedin className="h-10 w-10" />
            <span className="text-sm">LinkedIn</span>
          </a>
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-blue-400 transition-colors duration-300 flex flex-col items-center gap-2"
          >
            <Github className="h-10 w-10" />
            <span className="text-sm">GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
