"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  Music2,
  Settings,
  AlertTriangle,
  HelpCircle,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Schedule", href: "/schedule", icon: Calendar },
  { label: "Audio Library", href: "/audio", icon: Music2 },
  { label: "Settings", href: "/settings", icon: Settings },
];

const bottomItems = [
  { label: "Help", href: "/help", icon: HelpCircle },
  { label: "Logout", href: "/logout", icon: LogOut },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-[120px] bg-white border-r border-gray-100 flex flex-col z-40">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-gray-100">
        <span className="block text-[#C0001D] font-bold text-sm leading-tight">SmartBell</span>
        <span className="block text-[10px] text-gray-400 mt-0.5">System Online</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 flex flex-col gap-1 px-2 py-4">
        {navItems.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center gap-1.5 px-2 py-3 rounded-lg text-[10px] font-medium transition-colors",
                active
                  ? "bg-[#C0001D] text-white"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
              )}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Emergency Bell */}
      <div className="px-3 pb-4">
        <button className="w-full bg-[#C0001D] hover:bg-[#a0001a] text-white text-[9px] font-bold uppercase tracking-wide py-3 px-2 rounded-lg flex flex-col items-center gap-1 transition-colors">
          <AlertTriangle size={14} />
          Trigger Emergency Bell
        </button>
      </div>

      {/* Bottom Links */}
      <div className="border-t border-gray-100 px-2 py-3 flex flex-col gap-1">
        {bottomItems.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex flex-col items-center gap-1 px-2 py-2 rounded-lg text-[10px] text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <Icon size={14} />
            {label}
          </Link>
        ))}
      </div>
    </aside>
  );
}