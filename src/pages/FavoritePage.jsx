import React from "react";
import { useNavigate } from "react-router-dom";
import { Heart, User, Image } from "lucide-react";
import FavoriteCard from "../components/FavoriteCard";
import BottomNav from "../components/BottomNav";
export default function FavoritePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 p-4 text-primary">
      {/* Logo */}
      <div className="flex justify-center">
        <img
          src="src\Images\IMG_5216.JPG"
          alt="Church Logo"
          className="h-24 w-24 rounded-full border-4 border-[#f7c600] shadow-md transition-transform duration-300 hover:rotate-2"
        />
      </div>
        <h2 className="text-xl font-semibold text-[#710020] my-4 flex items-center justify-center gap-2">
        <Heart className="w-5 h-5" />
        Favorites
      </h2>
      

      {/* Favorite Cards */}
      <div className="space-y-6">
        <FavoriteCard
          icon={<User size={20} />}
          title="Favorite Members"
          count="1 member"
          onClick={() => navigate("/FavoriteMembersPage")}
        />
        <FavoriteCard
          icon={<Image size={20} />}
          title="Favorite Pictures"
          count="0 pictures"
          onClick={() => navigate("/FavoritePicturesPage")}
        />
      </div>
      <BottomNav />
    </div>
  );
}
