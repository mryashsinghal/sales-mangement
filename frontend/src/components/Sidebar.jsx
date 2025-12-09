import React from "react";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r min-h-screen flex-shrink-0">
      <div className="p-4">
        {/* Logo / Account */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-indigo-800 flex items-center justify-center text-white font-semibold">
            V
          </div>
          <div>
            <div className="text-sm font-semibold">Vault</div>
            <div className="text-xs text-gray-500">Yash Singhal</div>
          </div>
          <div className="ml-auto text-gray-400 text-sm">▾</div>
        </div>

        {/* Nav */}
        <nav className="mt-2">
          <ul className="space-y-1 text-sm">
            <li>
              <button className="w-full text-left flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-50">
                <span className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-xs">D</span>
                <span className="flex-1">Dashboard</span>
              </button>
            </li>

            <li>
              <button className="w-full text-left flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-50">
                <span className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-xs">N</span>
                <span className="flex-1">Nexus</span>
              </button>
            </li>

            <li>
              <button className="w-full text-left flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-50">
                <span className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-xs">I</span>
                <span className="flex-1">Intake</span>
              </button>
            </li>

            <li className="mt-2">
              <div className="px-3 text-xs text-gray-500 uppercase tracking-wide">Services</div>
              <ul className="mt-1 space-y-1 ml-1">
                <li>
                  <button className="w-full text-left flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-50 text-sm">
                    <span className="text-sm text-gray-400">◦</span>
                    <span>Pre-active</span>
                  </button>
                </li>
                <li>
                  <button className="w-full text-left flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-50 text-sm">
                    <span className="text-sm text-gray-400">◦</span>
                    <span>Active</span>
                  </button>
                </li>
                <li>
                  <button className="w-full text-left flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-50 text-sm">
                    <span className="text-sm text-gray-400">◦</span>
                    <span>Blocked</span>
                  </button>
                </li>
                <li>
                  <button className="w-full text-left flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-50 text-sm">
                    <span className="text-sm text-gray-400">◦</span>
                    <span>Closed</span>
                  </button>
                </li>
              </ul>
            </li>

            <li className="mt-2">
              <div className="px-3 text-xs text-gray-500 uppercase tracking-wide">Invoices</div>
              <ul className="mt-1 space-y-1 ml-1">
                <li>
                  <button className="w-full text-left flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-50 text-sm font-medium">
                    <span className="text-sm text-gray-400">◦</span>
                    <span>Proforma Invoices</span>
                  </button>
                </li>
                <li>
                  <button className="w-full text-left flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-50 text-sm">
                    <span className="text-sm text-gray-400">◦</span>
                    <span>Final Invoices</span>
                  </button>
                </li>
              </ul>
            </li>
          </ul>
        </nav>
      </div>
     
    </aside>
  );
}
