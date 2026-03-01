"use client";

import { Menu, PanelLeftClose, PanelLeftOpen, Bell } from "lucide-react";

export default function Navbar({ setIsOpen, collapsed, setCollapsed }) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between shadow-sm">

      <div className="flex items-center gap-4">

        <button onClick={() => setIsOpen(true)} className="md:hidden">
          <Menu size={22} />
        </button>

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden md:block text-[#032D60]"
        >
          {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
        </button>

        <h1 className="text-lg font-semibold text-[#032D60]">
          Salesforce Management
        </h1>

      </div>

      <div className="flex items-center gap-6">
        <Bell size={20} className="text-[#032D60]" />
        <div className="w-9 h-9 bg-[#0176D3] rounded-full flex items-center justify-center text-white font-semibold">
          V
        </div>
      </div>

    </header>
  );
}