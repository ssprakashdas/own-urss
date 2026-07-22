import {
  LayoutDashboard,
  CalendarPlus,
  Car,
  History,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menu = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/owner" },
  { name: "Book Driver", icon: CalendarPlus, path: "/owner/book" },
  { name: "Active Trips", icon: Car, path: "/owner/trips" },
  { name: "History", icon: History, path: "/owner/history" },
  { name: "Settings", icon: Settings, path: "/owner/settings" },
];

export default function Sidebar() {
  return (
    <aside className="h-screen w-64 border-r border-slate-200 bg-white">
      <div className="border-b p-6">
        <h1 className="text-2xl font-bold text-blue-600">
          Own Urs
        </h1>
      </div>

      <nav className="space-y-2 p-4">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`
              }
            >
              <Icon size={20} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}