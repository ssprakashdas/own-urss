import { Bell, Search, UserCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-8">
      <div className="flex items-center gap-3 rounded-xl border px-4 py-2">
        <Search size={18} />
        <input
          placeholder="Search..."
          className="outline-none"
        />
      </div>

      <div className="flex items-center gap-5">
        <Bell className="cursor-pointer" />
        <UserCircle size={32} />
      </div>
    </header>
  );
}