"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  Image,
  Images,
  Phone,
  Settings,
  LogOut,
} from "lucide-react";

const menus = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Products",
    href: "/admin/products",
    icon: Package,
  },
  {
    title: "Hero",
    href: "/admin/hero",
    icon: Image,
  },
  {
    title: "Gallery",
    href: "/admin/gallery",
    icon: Images,
  },
  {
    title: "Contact",
    href: "/admin/contact",
    icon: Phone,
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen border-r bg-white">
      <div className="p-6 text-xl font-bold">
        Cutella CMS
      </div>

      <nav className="space-y-1 px-3">
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <Link
              key={menu.href}
              href={menu.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-gray-100"
            >
              <Icon size={18} />

              {menu.title}
            </Link>
          );
        })}

        <Link
          href="/admin/logout"
          className="mt-10 flex items-center gap-3 rounded-lg px-3 py-2 text-red-600 hover:bg-red-50"
        >
          <LogOut size={18} />

          Logout
        </Link>
      </nav>
    </aside>
  );
}