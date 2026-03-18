"use client";

import type { DashboardData } from "@/lib/mock-data";

export type WidgetId = "status-strip" | "nodes-status" | "users-trend";

type WidgetRendererProps = {
  data: DashboardData;
};

type Point = {
  x: number;
  y: number;
};

const chartWidth = 581;
const chartHeight = 258;
const topInset = 26;
const bottomInset = 24;
const maxY = 30000;

function buildLinePath(points: Point[]) {
  return points
    .map((point, index) =>
      `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`
    )
    .join(" ");
}

function buildPoints(values: number[]) {
  const usableHeight = chartHeight - topInset - bottomInset;
  const stepX = chartWidth / Math.max(values.length - 1, 1);

  return values.map((value, index) => ({
    x: stepX * index,
    y: topInset + usableHeight * (1 - value / maxY)
  }));
}

function buildStatusSquares(live: number, stale: number, offline: number) {
  const rowLengths = [32, 32, 24];
  const totalSquares = rowLengths.reduce((sum, length) => sum + length, 0);
  const total = Math.max(live + stale + offline, 1);
  const liveWeight = 0.14;
  const staleWeight = 0.57;
  const liveSquares = Math.max(
    1,
    Math.round(((live / total) * 0.2 + liveWeight * 0.8) * totalSquares)
  );
  const staleSquares = Math.max(
    1,
    Math.round(((stale / total) * 0.2 + staleWeight * 0.8) * totalSquares)
  );
  const offlineSquares = Math.max(1, totalSquares - liveSquares - staleSquares);
  const colors = [
    ...Array.from({ length: liveSquares }, () => "#739341"),
    ...Array.from({ length: staleSquares }, () => "#B3D381"),
    ...Array.from({ length: offlineSquares }, () => "#E3E9D9")
  ].slice(0, totalSquares);

  while (colors.length < totalSquares) {
    colors.push("#E3E9D9");
  }

  let cursor = 0;

  return rowLengths.map((length) => {
    const row = colors.slice(cursor, cursor + length);
    cursor += length;
    return row;
  });
}

function SegmentedBar({
  live,
  stale,
  offline
}: {
  live: number;
  stale: number;
  offline: number;
}) {
  const total = Math.max(live + stale + offline, 1);

  return (
    <div className="flex h-2 w-full overflow-hidden rounded-[1px] bg-[#e3e9d9]">
      <div
        className="h-full bg-[#739341]"
        style={{ width: `${(live / total) * 100}%` }}
      />
      <div
        className="h-full bg-[#b3d381]"
        style={{ width: `${(stale / total) * 100}%` }}
      />
      <div
        className="h-full bg-[rgba(115,147,65,0.2)]"
        style={{ width: `${(offline / total) * 100}%` }}
      />
    </div>
  );
}

function StatusStripWidget({ data }: WidgetRendererProps) {
  const { live, stale, offline } = data.statusCounts;
  const squareRows = buildStatusSquares(live, stale, offline);

  return (
    <section className="flex h-full flex-col justify-center rounded-[4px] border border-[rgba(227,233,217,0.4)] bg-[#f9f9fa] px-4 py-4 md:px-8 md:py-4">
      <div className="grid items-center gap-6 lg:grid-cols-[322px_minmax(0,1fr)] lg:gap-16">
        <div className="w-full">
          <p className="text-[14px] font-semibold leading-5 text-black">
            Node Status
          </p>
          <div className="mt-1.5">
            <SegmentedBar live={live} stale={stale} offline={offline} />
          </div>
          <div className="mt-1 flex flex-wrap gap-x-8 gap-y-1 text-[10px] leading-4">
            <span className="text-[#739341]">&bull; live {live}</span>
            <span className="text-[#b3d381]">&bull; stale {stale}</span>
            <span className="text-[rgba(115,147,65,0.4)]">
              &bull; offline {offline}
            </span>
          </div>
        </div>

        <div className="grid gap-[3px] justify-start">
          {squareRows.map((row, rowIndex) => (
            <div
              key={`status-row-${rowIndex}`}
              className="flex gap-[3px]"
            >
              {row.map((color, columnIndex) => (
                <span
                  key={`status-cell-${rowIndex}-${columnIndex}`}
                  className="h-3 w-3 rounded-[1px]"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function UsersTrendChart({ data }: WidgetRendererProps) {
  const thisYearValues = data.userTrend.map((point) => point.thisYear);
  const lastYearValues = data.userTrend.map((point) => point.lastYear);
  const thisYearPath = buildLinePath(buildPoints(thisYearValues));
  const lastYearPath = buildLinePath(buildPoints(lastYearValues));

  return (
    <div className="grid gap-4 lg:grid-cols-[23px_minmax(0,1fr)]">
      <div className="flex h-[258px] flex-col justify-between text-right text-[12px] leading-4 text-black/40">
        <span>30K</span>
        <span>20K</span>
        <span>10K</span>
        <span>0</span>
      </div>

      <div>
        <div className="relative h-[258px] w-full">
          <div className="absolute left-0 top-0 h-px w-full bg-black/10" />
          <div className="pointer-events-none absolute inset-x-[12%] top-[22%] h-[48%] rounded-full bg-[radial-gradient(circle,rgba(224,214,196,0.42),rgba(255,255,255,0))]" />
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="h-full w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={lastYearPath}
              fill="none"
              stroke="#a0bce8"
              strokeDasharray="3 4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <path
              d={thisYearPath}
              fill="none"
              stroke="#111111"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div className="mt-3 grid grid-cols-7 text-center text-[12px] leading-4 text-black/40">
          {data.userTrend.map((point) => (
            <span key={point.month}>{point.month}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function NodesStatusWidget({ data }: WidgetRendererProps) {
  return (
    <section className="flex h-full flex-col justify-center rounded-[4px] border border-[rgba(227,233,217,0.4)] bg-white px-4 py-4 md:px-8 md:py-4">
      <p className="text-[14px] font-semibold leading-4 text-black">
        Nodes Status
      </p>
      <div className="mt-6 space-y-5">
        {data.nodeHealth.map((row) => (
          <div
            key={row.name}
            className="grid items-center gap-3 text-[10px] leading-4 text-[#739341] lg:grid-cols-[88px_minmax(0,1fr)]"
          >
            <span className="text-right">{row.name}</span>
            <SegmentedBar
              live={row.live}
              stale={row.stale}
              offline={row.offline}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function UsersTrendWidget({ data }: WidgetRendererProps) {
  return (
    <section className="h-full rounded-[4px] border border-[rgba(227,233,217,0.4)] bg-[#f9f9fa] px-4 py-4 md:px-6 md:py-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] leading-5">
        <span className="text-[14px] font-semibold leading-5 text-black">
          Total Users
        </span>
        <span className="text-black/40">Total Projects</span>
        <span className="text-black/40">Operating Status</span>
        <span className="text-[14px] text-black/20">|</span>
        <span className="inline-flex items-center gap-1.5 text-black">
          <span className="h-[5px] w-[5px] rounded-full bg-black" />
          This year
        </span>
        <span className="inline-flex items-center gap-1.5 text-black">
          <span className="h-[5px] w-[5px] rounded-full bg-black" />
          Last year
        </span>
      </div>

      <div className="mt-4 min-w-0">
        <UsersTrendChart data={data} />
      </div>
    </section>
  );
}

const renderers: Record<WidgetId, (props: WidgetRendererProps) => JSX.Element> = {
  "status-strip": StatusStripWidget,
  "nodes-status": NodesStatusWidget,
  "users-trend": UsersTrendWidget
};

export function DashboardWidget({
  id,
  data
}: {
  id: WidgetId;
  data: DashboardData;
}) {
  const Renderer = renderers[id];
  return <Renderer data={data} />;
}
