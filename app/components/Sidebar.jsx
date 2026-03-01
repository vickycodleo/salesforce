"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  BarChart3,
  Settings,
} from "lucide-react";

export default function Sidebar({ isOpen, setIsOpen, collapsed }) {
  const pathname = usePathname();

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Leads", icon: Users, path: "/leads" },
    { name: "Opportunities", icon: Briefcase, path: "/opportunities" },
    { name: "Reports", icon: BarChart3, path: "/reports" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <motion.aside
        animate={{ width: collapsed ? 85 : 260 }}
        transition={{ duration: 0.3 }}
        className={`
          fixed md:relative
          top-0 left-0
          h-screen
          bg-[#032D60]
          text-white
          z-50
          shadow-xl
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* Logo Section */}
        {/* Logo Section */}
<div className="h-24 flex items-center justify-center border-b border-[#0B5CAB] px-4">
  <motion.div
    animate={{ scale: collapsed ? 0.75 : 1 }}
    transition={{ duration: 0.3 }}
    className="w-full flex items-center justify-center"
  >
    <div className="rounded-xl px-4 py-2 shadow-sm flex items-center justify-center">
      <Image
        src="/logo.svg"
        alt="Salesforce Logo"
        width={collapsed ? 32 : 120}
        height={collapsed ? 32 : 45}
        className="object-contain"
        priority
      />
    </div>
  </motion.div>
</div>

        {/* Menu Section */}
        <div className="mt-10 px-4">
          <ul className="flex flex-col">
            {menu.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.path;

              return (
                <li key={item.name} className="mb-4 last:mb-0">
                  <Link
                    href={item.path}
                    title={collapsed ? item.name : ""}
                    onClick={() => setIsOpen(false)}
                  >
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.2 }}
                      className={`
                        flex items-center
                        ${collapsed ? "justify-center" : "gap-3"}
                        px-4 py-4
                        rounded-xl
                        transition-all duration-200
                        ${
                          active
                            ? "bg-[#0176D3] shadow-md"
                            : "hover:bg-[#0B5CAB]"
                        }
                      `}
                    >
                      <Icon size={20} />
                      {!collapsed && (
                        <span className="text-sm tracking-wide">
                          {item.name}
                        </span>
                      )}
                    </motion.div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </motion.aside>
    </>
  );
}