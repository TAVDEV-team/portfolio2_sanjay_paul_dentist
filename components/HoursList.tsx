"use client";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function HoursList({ hours, today }: { hours: string[][]; today: string }) {
  const { dictionary: t } = useLanguage();

  return (
    <ul className="mt-4 text-slate-700">
      {hours.map(([day, time], index) => {
        const isToday = day === today;
        return (
          <li
            key={day}
            className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${isToday ? "bg-mist font-bold text-ink" : ""}`}
          >
            <span className="flex items-center gap-2">
              {t.hours.days[index] ?? day}
              {isToday && <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-bold text-white">{t.hours.today}</span>}
            </span>
            <span className={isToday ? "text-ink" : "font-medium text-ink"}>{t.hours.times[index] ?? time}</span>
          </li>
        );
      })}
    </ul>
  );
}