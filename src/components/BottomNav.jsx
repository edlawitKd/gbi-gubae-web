import React from "react";
import { Home, Users, Heart, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function BottomNav() {
  const navigate = useNavigate();

  const navItems = [
    { icon: <Home size={20} />, label: "Home", path: "/" },
    { icon: <Users size={20} />, label: "Members", path: "/MembersPage" },
    { icon: <Heart size={20} />, label: "Favorite", path: "/FavoritePage" },
    { icon: <User size={20} />, label: "Profile", path: "/ProfilePage" },
  ];

  return (
    <div className="fixed bottom-0 mt-4 left-0 w-full z-50 border-t px-4 py-2 flex justify-around bg-white shadow-md rounded-t-2xl">
      {navItems.map((item, idx) => (
        <div
          key={idx}
          onClick={() => navigate(item.path)}
          className="flex flex-col items-center text-primary hover:text-secondary cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95"
        >
          <span>{item.icon}</span>
          <span className="text-xs mt-1">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
