import { Link } from "@tanstack/react-router";

const items = [
  { label: "Home", to: "/" as const },
  { label: "About Me", to: "/about" as const },
  { label: "Work Experience", to: "/work-experience" as const },
  { label: "Tools", to: "/tools" as const },
];

export function NavBar() {
  return (
    <nav className="sticky top-7 z-40 flex justify-center px-4 pt-3 pb-2">
      <ul className="flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-white/40 bg-white/70 px-2 py-1.5 shadow-[0_8px_24px_rgba(15,23,42,0.12)] backdrop-blur-md">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              to={item.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "bg-white text-neutral-900 shadow-sm" }}
              className="block rounded-full px-3 py-1.5 text-[11px] font-medium text-neutral-700 transition-colors hover:bg-white/80 hover:text-neutral-900 sm:px-4 sm:text-[12px]"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
