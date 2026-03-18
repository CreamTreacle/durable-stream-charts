"use client";

import { useEffect, useState } from "react";
import {
  RiLayoutLeftLine,
  RiLayoutGridLine
} from "@remixicon/react";
import { GridCanvas } from "@/components/dashboard/grid-canvas";
import { Sidebar } from "@/components/dashboard/sidebar";
import { TimelineView } from "@/components/dashboard/timeline-view";
import {
  advanceDashboardData,
  createInitialDashboardData,
  dashboardLayout
} from "@/lib/mock-data";

export function DashboardShell({
  view
}: {
  view: "overview" | "timeline";
}) {
  const [dashboardData, setDashboardData] = useState(createInitialDashboardData);
  const pageLabel = view === "overview" ? "Overview" : "Timeline";

  useEffect(() => {
    const interval = window.setInterval(() => {
      setDashboardData((current) => advanceDashboardData(current));
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <main className="h-[100dvh] overflow-y-auto bg-white md:overflow-hidden">
      <div className="grid h-full min-h-0 md:grid-cols-[212px_minmax(0,1fr)]">
        <Sidebar currentView={view} />

        <section className="flex min-h-0 min-w-0 flex-col overflow-hidden bg-white">
          <header className="flex h-[68px] shrink-0 items-center justify-between border-b border-black/10 px-4 md:px-7">
            <div className="flex items-center gap-2 md:gap-3">
              <button
                type="button"
                aria-label="Toggle sidebar"
                className="flex h-6 w-6 items-center justify-center rounded-full text-black transition hover:bg-black/5"
              >
                <RiLayoutLeftLine className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1 text-[12px] leading-4 md:gap-2">
                <span className="flex items-center gap-2 rounded-[12px] px-3 py-1 text-black/40">
                  <RiLayoutGridLine className="h-4 w-4 text-black" />
                  Dashboards
                </span>
                <span className="text-black/10">/</span>
                <span className="rounded-[12px] px-3 py-1 text-black">
                  {pageLabel}
                </span>
              </div>
            </div>

            <div className="rounded-[4px] bg-[#f9f9fa] px-3 py-1 text-[12px] leading-5 text-black/20">
              {dashboardData.lastUpdated}
            </div>
          </header>

          <div className="flex-1 overflow-y-auto md:overflow-hidden">
            <div className="h-full p-1">
              <div
                className={`h-full min-h-[440px] min-w-0 ${
                  view === "overview" ? "md:max-h-[460px]" : ""
                }`}
              >
                {view === "overview" ? (
                  <GridCanvas layout={dashboardLayout} data={dashboardData} />
                ) : (
                  <TimelineView data={dashboardData} />
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
