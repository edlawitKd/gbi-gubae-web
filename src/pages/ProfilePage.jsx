import React from "react";
import { Link } from "react-router-dom";
import {
  LogOutIcon,
  HeartIcon,
  HelpCircleIcon,
  FileTextIcon,
  UserIcon,
  ShieldIcon,
  BellIcon,
  LockIcon,
} from "lucide-react";
import BottomNav from "../components/BottomNav";

export default function ProfilePage() {
  const user = {
    name: "ሰብለ መኮንን",
    role: "Member | ትምህርት ክፍል",
    image: "src/images/girlPic.jpeg",   
    banner: "src/images/amanuel.jpg",     
  };

  const onLogout = () => {
    console.log("Logged out");
  };

  return (
    <div className="min-h-screen mb-20 bg-gray-100 p-4 text-primary">
      {/* Header */}
      <div className="relative w-full h-40">
        <img
          src={user.banner}
          alt="Banner"
          className="w-full h-full object-cover rounded-xl"
        />
        <div className="absolute inset-0 bg-primary/50 rounded-xl" />
      </div>

      {/* Profile Info */}
      <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center mb-6">
        <img
          src={user.image}
          alt={user.name}
          className="w-24 h-24 rounded-full object-cover border-4 border-secondary mb-2"
        />
        <h3 className="font-semibold text-xl">{user.name}</h3>
        <p className="text-sm text-dark">{user.role}</p>
      </div>

      {/* Account Settings */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Account</h2>
        <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
          <Link
            to="/settings/profile"
            className="flex items-center p-4 hover:bg-gray-50 border-b border-gray-100"
          >
            <IconWrap icon={<UserIcon size={20} />} />
            <span className="font-medium">Edit profile</span>
          </Link>
          <Link
            to="/settings/security"
            className="flex items-center p-4 hover:bg-gray-50 border-b border-gray-100"
          >
            <IconWrap icon={<ShieldIcon size={20} />} />
            <span className="font-medium">Security</span>
          </Link>
          <Link
            to="/settings/notifications"
            className="flex items-center p-4 hover:bg-gray-50 border-b border-gray-100"
          >
            <IconWrap icon={<BellIcon size={20} />} />
            <span className="font-medium">Notifications</span>
          </Link>
          <Link
            to="/settings/privacy"
            className="flex items-center p-4 hover:bg-gray-50 border-b border-gray-100"
          >
            <IconWrap icon={<LockIcon size={20} />} />
            <span className="font-medium">Privacy</span>
          </Link>
          <Link
            to="/settings/socials"
            className="flex items-center p-4 hover:bg-gray-50"
          >
            <IconWrap
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-[#800020]"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              }
            />
            <span className="font-medium">Link social accounts</span>
          </Link>
        </div>
      </div>

      {/* Support & About */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Support & About</h2>
        <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
          <Link
            to="/settings/donate"
            className="flex items-center p-4 hover:bg-gray-50 border-b border-gray-100"
          >
            <IconWrap icon={<HeartIcon size={20} />} />
            <span className="font-medium">Donate</span>
          </Link>
          <Link
            to="/settings/help"
            className="flex items-center p-4 hover:bg-gray-50 border-b border-gray-100"
          >
            <IconWrap icon={<HelpCircleIcon size={20} />} />
            <span className="font-medium">Help & Support</span>
          </Link>
          <Link
            to="/settings/terms"
            className="flex items-center p-4 hover:bg-gray-50"
          >
            <IconWrap icon={<FileTextIcon size={20} />} />
            <span className="font-medium">Terms and Policies</span>
          </Link>
        </div>
      </div>

      {/* Logout */}
      <div className="mt-8">
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center space-x-2 p-4 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-800 font-medium"
        >
          <LogOutIcon size={20} />
          <span>Log Out</span>
        </button>
      </div>

      <BottomNav />
    </div>
  );
}

// Reusable icon wrapper component
function IconWrap({ icon }) {
  return (
    <div className="w-10 h-10 rounded-full bg-[#FFD700] flex items-center justify-center mr-4">
      {icon}
    </div>
  )
}
