import {
  Code,
  LockIcon,
  Database,
  HardDrive,
  Key,
  Network,
  Target,
} from "lucide-react";
import React from "react";
import SkillCard from "../components/SkillCard";

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          <Target className="inline-block h-8 w-8 mr-2 text-blue-400" />{" "}
          Technical Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <SkillCard
            icon={<LockIcon className="h-8 w-8 text-blue-500" />}
            title="Security & Pentesting"
            skills={[
              "Metasploit",
              "Nmap",
              "Wireshark",
              "Burp Suite",
              "John the Ripper",
              "SIEM (Splunk)",
              "Vulnerability Assessment",
            ]}
          />
          <SkillCard
            icon={<Network className="h-8 w-8 text-blue-500" />}
            title="Networking & OS"
            skills={[
              "TCP/IP Suite",
              "DNS, DHCP, HTTP/S",
              "Firewall Configuration",
              "Linux (Kali, Ubuntu)",
              "Windows Server",
              "Bash & PowerShell",
            ]}
          />
          <SkillCard
            icon={<Code className="h-8 w-8 text-blue-500" />}
            title="Programming"
            skills={[
              "Python (Scapy, Pandas)",
              "JavaScript (Node.js)",
              "SQL",
              "C++",
              "Git & GitHub",
            ]}
          />
          <SkillCard
            icon={<Key className="h-8 w-8 text-blue-500" />}
            title="Cryptography"
            skills={[
              "PKI",
              "Encryption Standards (AES, RSA)",
              "Hashing Algorithms",
              "SSL/TLS Handshake",
            ]}
          />
          <SkillCard
            icon={<HardDrive className="h-8 w-8 text-blue-500" />}
            title="Digital Forensics"
            skills={[
              "Autopsy",
              "Volatility Framework",
              "File System Analysis",
              "Memory Forensics",
              "Log Analysis",
            ]}
          />
          <SkillCard
            icon={<Database className="h-8 w-8 text-blue-500" />}
            title="Cloud & Databases"
            skills={[
              "AWS Security (IAM, S3)",
              "Docker Basics",
              "MySQL, PostgreSQL",
              "Secure Configuration",
            ]}
          />
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
