import React from "react";
import { ArrowRight } from "lucide-react";

export default function FavoriteCard({ icon, title, count, onClick }) {
  return (
    <div
      onClick={onClick}
      className="flex items-center justify-between bg-white rounded-xl shadow p-4 cursor-pointer hover:shadow-md transition-all"
    >
      <div className="flex items-center gap-4">
        <div className="bg-secondary text-primary p-2 rounded-full">
          {icon}
        </div>
        <div>
          <p className="text-primary font-semibold">{title}</p>
          <p className="text-sm text-dark">{count}</p>
        </div>
      </div>
      <ArrowRight className="text-primary" />
    </div>
  );
}
