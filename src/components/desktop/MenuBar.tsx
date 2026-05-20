import { useClock } from "@/hooks/useClock";
import { Battery, Wifi, Search, Home } from "lucide-react";

export function MenuBar() {
  const now = useClock();
  const time = now
    ? now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
    : "--:--";
  const date = now
    ? now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
    : "";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="menubar-glass fixed left-0 right-0 top-0 z-50 flex h-7 items-center justify-between border-b border-black/10 px-3 text-[13px] font-system text-neutral-800">
      <div className="flex items-center gap-4">
        <span className="text-[15px] leading-none"></span>
        <span className="font-semibold">Katherine Natalia</span>
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1 rounded px-1.5 py-0.5 font-semibold text-neutral-900 hover:bg-black/5"
        >
          <Home className="h-3.5 w-3.5" />
          Home
        </button>
        {["File", "Edit", "View", "Go", "Window", "Help"].map((m) => (
          <span key={m} className="hidden cursor-default text-neutral-700/90 hover:text-black md:inline">
            {m}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3 text-neutral-700">
        <Battery className="h-4 w-4" />
        <Wifi className="h-3.5 w-3.5" />
        <Search className="h-3.5 w-3.5" />
        <span className="tabular-nums">
          {date} {time}
        </span>
        <div className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-rose-300 to-amber-300 text-[10px] font-semibold text-white">
          KN
        </div>
      </div>
    </div>
  );
}

