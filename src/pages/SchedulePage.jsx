import React from "react";
import { CalendarDays } from "lucide-react";
import HomeCardDetail from "../components/HomeCardDetail";
import BottomNav from "../components/BottomNav";

const schedules = [
  {
    title: "ሰኞ",
    subtitle: [
      "12:00 AM - 1:40 AM፡ መዝሙር ክፍል፤ ህፃናት ክፍል ና እቅድ ክፍል ጸሎት",
      "12:00 PM - 1:40 PM: Freshmen Course"
    ],
    icon: <CalendarDays size={20} />
  },
  {
    title: "ማክሰኞ",
    subtitle: [
      "12:00 AM - 1:40 AM፡ ትምህርት ክፍል ና ልማት ክፍል ጸሎት",
      "12:00 PM - 1:40 PM፡ 2ተኛ አመት ኮርስ"
    ],
    icon: <CalendarDays size={20} />
  },
  {
    title: "ረቡዕ",
    subtitle: [
      "12:00 AM - 1:40 AM፡ መዝሙር ጥናት",
      "12:00 PM - 1:40 PM፡ 3ተኛ አመት ኮርስ"
    ],
    icon: <CalendarDays size={20} />
  },
  {
    title: "ሃሙስ",
    subtitle: ["12:00 PM - 1:40 PM፡ አንድነት መዝሙር ጥናት"],
    icon: <CalendarDays size={20} />
  },
  {
    title: "አርብ",
    subtitle: [
      "12:00 AM - 1:40 AM፡ አንድነት ፀሎት መርሀግብር",
      "12:00 PM - 1:40 PM፡ ጥያቄ እና መልስ"
    ],
    icon: <CalendarDays size={20} />
  },
  {
    title: "ቅዳሜ",
    subtitle: ["8:00 PM - 12:00 PM፡ አብነት ትምህርት"],
    icon: <CalendarDays size={20} />
  }
];

export default function SchedulePage() {
  return (
    <section className="p-4">
      <h2 className="text-xl font-semibold text-[#710020] mb-4 flex items-center gap-2">
        <CalendarDays className="w-5 h-5" />
        ሰአታት መርሃ ግብሮት
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {schedules.map((schedule, idx) => (
          <HomeCardDetail
            key={idx}
            title={schedule.title}
            subtitle={schedule.subtitle}
            icon={schedule.icon}
          />
        ))}
      </div>
      <BottomNav />
    </section>
  );
}
