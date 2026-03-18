"use client";

import Link from "next/link";
import {
  RiArrowRightSLine,
  RiCompass3Line,
  RiLayoutGridLine,
  RiTimelineView
} from "@remixicon/react";

const navItems = [
  { label: "Overview", icon: RiLayoutGridLine, href: "/" },
  { label: "Timeline", icon: RiTimelineView, href: "/timeline" }
];

export function Sidebar({ currentView }: { currentView: "overview" | "timeline" }) {
  return (
    <aside className="flex min-h-[180px] flex-col justify-between border-b border-black/10 bg-white p-4 md:h-full md:border-b-0 md:border-r md:px-4 md:py-4">
      <div className="space-y-4">
        <p className="px-3 py-2 text-[14px] leading-5 text-black/40">Dashboards</p>

        <nav className="space-y-1">
          {navItems.map(({ label, icon: Icon, href }) => {
            const isActive =
              (currentView === "overview" && href === "/") ||
              (currentView === "timeline" && href === "/timeline");

            return (
              <Link
                key={label}
                href={href}
                className={`flex w-full items-center rounded-[12px] px-2 py-2 text-left text-[12px] leading-5 transition ${
                  isActive
                    ? "bg-[rgba(0,0,0,0.04)] text-black"
                    : "text-black"
                }`}
              >
                <span className="flex items-center gap-2">
                  {isActive ? (
                    <RiCompass3Line className="h-4 w-4" />
                  ) : (
                    <RiArrowRightSLine className="h-4 w-4 text-black/40" />
                  )}
                  <Icon className="h-4 w-4" />
                  {label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 rounded-[8px] px-3 py-2 text-center backdrop-blur-[20px]">
        <p className="text-[10px] leading-5 text-black/40">present by</p>
        <div className="flex items-center justify-center gap-1 text-[#a0bce8]">
          <span className="text-lg font-semibold tracking-[0.08em]">SnowUI</span>
        </div>
      </div>
    </aside>
  );
}
