"use client";
import { useEffect, useState } from "react";

export default function HoursList({ hours }: { hours: string[][] }) {
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    setToday(new Date().toLocaleDateString("en-US", { weekday: "long", timeZone: "Asia/Dhaka" }));
  }, []);

  return (
    <ul className="mt-4 text-slate-700">
      {hours.map(([day, time]) => {
        const isToday = day === today;
        return (
          <li
            key={day}
            className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${isToday ? "bg-mist font-bold text-ink" : ""}`}
          >
            <span className="flex items-center gap-2">
              {day}
              {isToday && <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-bold text-white">Today</span>}
            </span>
            <span className={isToday ? "text-ink" : "font-medium text-ink"}>{time}</span>
          </li>
        );
      })}
    </ul>
  );
}