import React from "react";

export default function HomeCardDetail({ title, subtitle, icon, image }) {
  return (
    <div className="bg-white rounded-xl shadow-md border p-4 flex items-start gap-4 hover:shadow-lg transition-all duration-300 animate-slideUp">
      {/* Icon or image (optional) */}
      {image ? (
        <img
          src={image}
          alt="icon"
          className="w-12 h-12 rounded-full object-cover border border-gray-300"
        />
      ) : (
        <div className="text-[#710020] bg-[#f7c600] rounded-full p-2">
          {icon}
        </div>
      )}

      {/* Text */}
      <div>
        <h3 className="text-[#710020] font-bold text-lg">{title}</h3>
        <p className="text-sm text-gray-600">{subtitle}</p>
      </div>
    </div>
  );
}
