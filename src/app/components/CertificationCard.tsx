"use client";
import React from "react";
import { FileText } from "lucide-react";

interface IssuerProps {
  title: string;
  issuer: string;
  date: string;
}

const CertificationCard = ({ title, issuer, date }: IssuerProps) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg flex items-center space-x-4 hover:bg-gray-700 transition-colors duration-300">
      <div className="bg-blue-600 p-3 rounded-full">
        <FileText className="h-6 w-6 text-white" />
      </div>
      <div>
        <h4 className="font-bold text-white">{title}</h4>
        <p className="text-sm text-gray-400">
          {issuer} - {date}
        </p>
      </div>
    </div>
  );
};

export default CertificationCard;
