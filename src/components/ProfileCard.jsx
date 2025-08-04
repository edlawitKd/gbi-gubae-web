import React from "react";
import { ArrowRight } from "lucide-react";

export default function ProfileCard({ icon, label, onClick }) {
  return (
    <div
      onClick={onClick}
      className="flex items-center justify-between p-4 bg-white rounded-xl shadow hover:shadow-md transition cursor-pointer"
    >
      <div className="flex items-center gap-4">
        <div className="bg-secondary text-primary p-2 rounded-full">
          {icon}
        </div>
        <p className="text-primary font-medium">{label}</p>
      </div>
      <ArrowRight className="text-primary" />
    </div>
  );
}
