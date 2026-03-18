"use client";

import type { DashboardData } from "@/lib/mock-data";

function formatCount(value: number) {
  return Intl.NumberFormat("en-US", {
    notation: value >= 10000 ? "compact" : "standard",
    maximumFractionDigits: value >= 10000 ? 1 : 0
  }).format(value);
}

function severityTone(severity: DashboardData["timelineTraces"][number]["severity"]) {
  if (severity === "alert") {
    return {
      dot: "bg-[#739341]",
      line: "bg-[rgba(115,147,65,0.65)]",
      badge: "bg-[rgba(115,147,65,0.12)] text-[#5b762f]"
    };
  }

  if (severity === "watch") {
    return {
      dot: "bg-[#b3d381]",
      line: "bg-[rgba(179,211,129,0.65)]",
      badge: "bg-[rgba(179,211,129,0.22)] text-[#6f8846]"
    };
  }

  return {
    dot: "bg-black",
    line: "bg-black/10",
    badge: "bg-black/5 text-black/60"
  };
}

export function TimelineView({ data }: { data: DashboardData }) {
  const items = data.timelineTraces;

  return (
    <div className="grid h-full min-h-0 gap-2 md:grid-cols-[minmax(0,1fr)_320px]">
      <section className="flex h-full min-h-0 flex-col rounded-[4px] border border-[rgba(227,233,217,0.4)] bg-white px-5 py-5 md:px-7">
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-black/10 pb-4">
          <div>
            <p className="text-[14px] font-semibold leading-5 text-black">
              Timeline
            </p>
            <p className="mt-1 text-[12px] leading-5 text-black/40">
              A route-level view for ongoing checkpoints and monthly user deltas.
            </p>
          </div>
          <div className="rounded-[4px] bg-[#f9f9fa] px-3 py-1 text-[12px] leading-5 text-black/40">
            {data.lastUpdated}
          </div>
        </div>

        <div className="mt-6 min-h-0 flex-1 space-y-6 overflow-y-auto pr-1">
          {items.map((item, index) => (
            <article key={item.id} className="grid gap-4 md:grid-cols-[28px_minmax(0,1fr)]">
              <div className="flex flex-col items-center">
                <span className={`h-3 w-3 rounded-full ${severityTone(item.severity).dot}`} />
                {index < items.length - 1 ? (
                  <span
                    className={`mt-2 h-full min-h-10 w-px ${severityTone(item.severity).line}`}
                  />
                ) : null}
              </div>

              <div className="rounded-[4px] border border-[rgba(227,233,217,0.45)] bg-[#f9f9fa] px-4 py-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[12px] leading-4 text-black/40">{item.time}</p>
                    <h2 className="mt-1 text-[14px] font-semibold leading-5 text-black">
                      {item.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-3 text-[12px] leading-4">
                    <span
                      className={`rounded-[999px] px-2 py-1 ${severityTone(item.severity).badge}`}
                    >
                      {item.severity}
                    </span>
                    <span className="text-black">
                      This year {formatCount(item.primary)}
                    </span>
                    <span className="text-black/40">
                      Last year {formatCount(item.secondary)}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-[12px] leading-5 text-black/60">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <aside className="flex h-full min-h-0 flex-col gap-2">
        <section className="rounded-[4px] border border-[rgba(227,233,217,0.4)] bg-[#f9f9fa] px-5 py-5">
          <p className="text-[14px] font-semibold leading-5 text-black">
            Current Snapshot
          </p>
          <div className="mt-4 space-y-3 text-[12px] leading-5">
            <div className="flex items-center justify-between">
              <span className="text-black/40">Live nodes</span>
              <span className="text-[#739341]">{data.statusCounts.live}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-black/40">Stale nodes</span>
              <span className="text-[#b3d381]">{data.statusCounts.stale}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-black/40">Offline nodes</span>
              <span className="text-black/60">{data.statusCounts.offline}</span>
            </div>
          </div>
        </section>

        <section className="rounded-[4px] border border-[rgba(227,233,217,0.4)] bg-white px-5 py-5">
          <p className="text-[14px] font-semibold leading-5 text-black">
            Development Note
          </p>
          <p className="mt-3 text-[12px] leading-5 text-black/60">
            The newest trace is inserted at the top every 3 seconds while the
            project is still running on local mock data.
          </p>
        </section>
      </aside>
    </div>
  );
}
