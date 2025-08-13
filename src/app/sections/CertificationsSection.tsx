import { FileText } from "lucide-react";
import CertificationCard from "../components/CertificationCard";

const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-white mb-12">
          <FileText className="inline-block h-8 w-8 mr-2 text-blue-400" />{" "}
          Certifications
        </h2>
        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* <CertificationCard
            title="CompTIA Security+"
            issuer="CompTIA"
            date="TBD"
          />
          <CertificationCard
            title="eLearnSecurity Junior Penetration Tester (eJPT)"
            issuer="INE"
            date="TBD"
          /> */}
          <CertificationCard
            title="Cisco Certified CyberOps Associate"
            issuer="Cisco"
            date="In Progress"
          />
          {/* <CertificationCard
            title="AWS Certified Cloud Practitioner"
            issuer="Amazon Web Services"
            date="TBD"
          /> */}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
