"use client";

import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";

export default function AdminClock() {
  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  useEffect(() => {
    const updateTime = () => setCurrentTime(new Date());

    updateTime();
    const timer = window.setInterval(updateTime, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const time = currentTime
    ? new Intl.DateTimeFormat("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(currentTime)
    : "--:--:--";

  const date = currentTime
    ? new Intl.DateTimeFormat("id-ID", {
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(currentTime)
    : "Memuat waktu";

  return (
    <div className="flex items-center gap-2.5 border-l border-slate-700/70 pl-4">
      <Clock3 className="h-4 w-4 text-cyan-400" aria-hidden="true" />
      <div className="leading-tight">
        <p className="font-mono text-sm font-semibold tracking-wide text-slate-100 tabular-nums">
          {time}
        </p>
        <p className="font-mono text-[10px] text-slate-500">{date} WIB</p>
      </div>
    </div>
  );
}