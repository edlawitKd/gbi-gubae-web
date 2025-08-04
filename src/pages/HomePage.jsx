import React from "react";
import { CalendarDays, Clock, BookOpen, Image } from "lucide-react";
import CardComponent from "../components/CardComponent";
import BottomNav from "../components/BottomNav";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100 text-[#710020] flex flex-col animate-fadeIn px-4 py-7 space-y-6">
      {/* Logo */}
      <div className="flex justify-center">
        <img
          src="src\Images\IMG_5216.JPG"
          alt="Church Logo"
          className="h-24 w-24 rounded-full border-4 border-[#f7c600] shadow-md transition-transform duration-300 hover:rotate-2"
        />
      </div>
       <h2 className="text-xl font-semibold text-[#710020] my-4 flex items-center justify-center gap-2">
        ሃረማያ ግቢ ጉባእ
      </h2>

      {/* Cards */}
      <div className="space-y-5">
        <CardComponent
          icon={<CalendarDays className="w-6 h-6" />}
          title="Upcoming Events"
          subtitle="View all upcoming church events"
          link="/UpcomingEventsPage"
        />
        <CardComponent
          icon={<Clock className="w-6 h-6" />}
          title="ሰአታት መርሃ ግብሮት"
          subtitle="Weekly schedules and programs"
          link="/SchedulePage"
        />
        <CardComponent
          icon={<BookOpen className="w-6 h-6" />}
          title="አገልግሎት ክፍላት"
          subtitle="Different service groups"
          link="/ClassPage"
        />
        <CardComponent
          icon={<Image className="w-6 h-6" />}
          title="የቀረበ ፎቶ"
          subtitle="Recent photos from events"
          link="/GalleryPage"
        />
      </div>
       <div className="fixed bottom-0 left-0 w-full z-50">
        <BottomNav />
      </div>
      </div>
  );
}
