import React from "react";
import HomeCardDetail from "../components/HomeCardDetail";
import { CalendarDays } from "lucide-react";
import BottomNav from "../components/BottomNav";

export default function UpcomingEventsPage() {
  const events = [
    {
      title: "ቅዱስ ሚካኤል ንግስ",
      subtitle: "ጥር 12, 7:00 AM - 3:30 AM ቦታ ገንደጀ",
      icon: <CalendarDays size={20} />,
    },
    {
      title: "Youth Bible Study",
      subtitle: "Aug 5, 4:00 PM in Room 3",
      icon: <CalendarDays size={20} />,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-4 space-y-4">
      <h2 className="text-xl font-semibold text-primary flex items-center space-x-2 mb-4">
        <CalendarDays className="w-5 h-5" />
        <span>Upcoming Events</span>
      </h2>

      <div className="grid grid-cols-1 sm:gris-cols-2 lg:grid-cols-3 gap-6">
      {events.map((event, idx) => (
        <HomeCardDetail
          key={idx}
          title={event.title}
          subtitle={event.subtitle}
          icon={event.icon}
        />
      ))}
    </div>
    <BottomNav />
    </div>
  );
}
