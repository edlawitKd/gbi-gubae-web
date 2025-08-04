import React from "react";
import {
  BookOpen,
  Volume2,
  HeartHandshake,
  Baby,
  Users,
  BarChart2
} from "lucide-react";
import AgelglotClass from "../components/AgelglotClass";
import BottomNav from "../components/BottomNav";

export default function ClassPage() {
  const classes = [
    {
      title: "ትምህርት ክፍል",
      quote: "“ከብር ይልቅ ትምህርትን…” — ምሳሌ 8፥10",
      leader: "_______",
      icon: <BookOpen size={20} />
    },
    {
      title: "መዝሙር ና ኪነጥበብ",
      quote: "“ላመስንህ ፍቀድልኝ”",
      leader: "ዲያቆን ያረድ",
      icon: <Volume2 size={20} />
    },
    {
      title: "ሞያ ና በጎ አድራጎት",
      quote: "የማይነቃነቅ ፍቅር በሥራ ታየ",
      leader: "_______",
      icon: <HeartHandshake size={20} />
    },
    {
      title: "ህፃናት ክፍል",
      quote: "“ሕፃናትን ተዉአቸው…” — ማቴዎስ 19፥14",
      leader: "_______",
      icon: <Baby size={20} />
    },
    {
      title: "አባላት ክፍል",
      quote: "አባላት እንደ አንድ አካል ይሠሩ",
      leader: "_______",
      icon: <Users size={20} />
    },
    {
      title: "ልማት ክፍል",
      quote: "“የቄሣርን ለቄሣር…” — ማርቆስ 12፥17",
      leader: "_______",
      icon: <BarChart2 size={20} />
    }
  ];

  return (
    <section className="p-4">
      <h2 className="text-xl font-semibold text-[#710020] mb-4 flex items-center gap-2">
        <BookOpen className="w-5 h-5" />
        አገልግሎት ክፍላት
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes.map((cls, idx) => (
          <AgelglotClass
            key={idx}
            title={cls.title}
            quote={cls.quote}
            leader={cls.leader}
            icon={cls.icon}
          />
        ))}
      </div>
      <BottomNav />
    </section>
  );
}
