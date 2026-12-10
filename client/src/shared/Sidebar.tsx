import { NavLink } from "react-router";
import {
  LayoutDashboard,
  Mic,
  History,
  ChartNoAxesCombined,
  Settings,
  AudioLines,
} from "lucide-react";

const NAV_ITEMS = [
  {
    name: "Overview",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    name: "New Interview",
    icon: Mic,
    href: "/interview",
  },
  {
    name: "Interview History",
    icon: History,
    href: "/history",
  },
  {
    name: "Performance",
    icon: ChartNoAxesCombined,
    href: "/performance",
  },
  {
    name: "Settings",
    icon: Settings,
    href: "/settings",
  },
];

const Sidebar = () => {
  return (
    <aside className="flex h-dvh w-64 shrink-0 flex-col border-r border-neutral-800 bg-neutral-950 text-white">
      <div className="flex items-center gap-3 border-b border-neutral-800 px-5 py-6">
        <AudioLines size={24} strokeWidth={1.8} />
        <h1 className="text-lg font-semibold tracking-tight">Mock Interview</h1>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3">
        <span className="px-3 pb-2 pt-4 text-xs font-medium uppercase tracking-wider text-neutral-500">
          Workspace
        </span>

        {NAV_ITEMS.map(({ name, icon: Icon, href }) => (
          <NavLink
            key={href}
            to={href}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors duration-150 ${
                isActive
                  ? "bg-neutral-800 text-white"
                  : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
              }`
            }>
            <Icon size={18} strokeWidth={1.8} />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-neutral-800 px-5 py-4">
        <p className="text-lg text-neutral-500">Logout</p>
      </div>
    </aside>
  );
};

export default Sidebar;
