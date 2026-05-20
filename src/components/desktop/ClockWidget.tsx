import { useClock } from "@/hooks/useClock";

export function ClockWidget() {
  const now = useClock();
  const time = now
    ? now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
    : "--:--";
  const date = now
    ? now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
    : "";
  return (
    <div className="glass rounded-2xl px-4 py-3 text-center shadow-md">
      <div className="text-[22px] font-semibold leading-none tabular-nums text-neutral-800">
        {time}
      </div>
      <div className="mt-1 text-[10px] uppercase tracking-wider text-neutral-600">{date}</div>
    </div>
  );
}
