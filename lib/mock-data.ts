export type StatusCounts = {
  live: number;
  stale: number;
  offline: number;
};

export type NodeHealthRow = {
  name: string;
  live: number;
  stale: number;
  offline: number;
};

export type UserTrendPoint = {
  month: string;
  thisYear: number;
  lastYear: number;
};

export type TimelineTrace = {
  id: string;
  time: string;
  title: string;
  detail: string;
  severity: "info" | "watch" | "alert";
  primary: number;
  secondary: number;
};

export type WidgetLayout = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

export type DashboardData = {
  lastUpdated: string;
  statusCounts: StatusCounts;
  nodeHealth: NodeHealthRow[];
  userTrend: UserTrendPoint[];
  timelineTraces: TimelineTrace[];
};

export const dashboardLayout: WidgetLayout[] = [
  { id: "status-strip", x: 0, y: 0, w: 12, h: 2 },
  { id: "nodes-status", x: 0, y: 2, w: 5, h: 6 },
  { id: "users-trend", x: 5, y: 2, w: 7, h: 6 }
];

const totalNodes = 538;

const baseNodeHealth: NodeHealthRow[] = [
  { name: "Server EUR-EA 01", live: 23, stale: 133, offline: 74 },
  { name: "Server US 01", live: 12, stale: 89, offline: 104 },
  { name: "Server US 02", live: 121, stale: 93, offline: 68 },
  { name: "Server US 03", live: 121, stale: 93, offline: 68 },
  { name: "Server US 04", live: 48, stale: 25, offline: 68 }
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];
const baseThisYear = [11800, 8200, 14600, 13800, 30200, 17100, 23300];
const baseLastYear = [5200, 12800, 21100, 6400, 15100, 22400, 24800];
const traceTitles = [
  "Node recovery event recorded",
  "Regional load rebalance completed",
  "Stale stream threshold updated",
  "Operator review checkpoint saved",
  "Latency watch window refreshed",
  "Traffic burst snapshot captured"
];

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function nudge(value: number, spread: number, min: number, max: number) {
  const delta = Math.round((Math.random() - 0.5) * spread * 2);
  return clamp(value + delta, min, max);
}

function formatTimestamp(date: Date) {
  const pad = (value: number) => value.toString().padStart(2, "0");

  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}  ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function formatShortTime(date: Date) {
  const pad = (value: number) => value.toString().padStart(2, "0");

  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function buildInitialTimelineTraces(): TimelineTrace[] {
  return [
    {
      id: "trace-initial-1",
      time: "15:32:45",
      title: "Node recovery event recorded",
      detail: "Server EUR-EA 01 recovered a live segment and reduced stale backlog.",
      severity: "info",
      primary: 23300,
      secondary: 24800
    },
    {
      id: "trace-initial-2",
      time: "15:29:45",
      title: "Regional load rebalance completed",
      detail: "US nodes picked up additional traffic after a temporary offline spike.",
      severity: "watch",
      primary: 17100,
      secondary: 22400
    },
    {
      id: "trace-initial-3",
      time: "15:26:45",
      title: "Stale stream threshold updated",
      detail: "Operator review accepted the current stale window for the overview board.",
      severity: "info",
      primary: 30200,
      secondary: 15100
    },
    {
      id: "trace-initial-4",
      time: "15:23:45",
      title: "Latency watch window refreshed",
      detail: "A fresh trace window has been opened for the active dashboard session.",
      severity: "alert",
      primary: 13800,
      secondary: 6400
    }
  ];
}

function buildTraceDetail(title: string, statusCounts: StatusCounts) {
  switch (title) {
    case "Node recovery event recorded":
      return `Live nodes rose to ${statusCounts.live} while offline nodes held at ${statusCounts.offline}.`;
    case "Regional load rebalance completed":
      return `The board is now balancing ${statusCounts.stale} stale nodes across the active servers.`;
    case "Stale stream threshold updated":
      return `The stale threshold check completed with ${statusCounts.stale} nodes still under observation.`;
    case "Operator review checkpoint saved":
      return `The latest operator checkpoint was saved against ${statusCounts.live + statusCounts.stale} tracked nodes.`;
    case "Latency watch window refreshed":
      return `A new watch window was created while ${statusCounts.offline} nodes remained offline.`;
    default:
      return `A new traffic burst snapshot was recorded with ${statusCounts.live} live nodes in the cluster.`;
  }
}

function buildNextTrace(
  statusCounts: StatusCounts,
  userTrend: UserTrendPoint[]
): TimelineTrace {
  const title = traceTitles[Math.floor(Math.random() * traceTitles.length)];
  const currentPoint = userTrend[userTrend.length - 1];
  const severity: TimelineTrace["severity"] =
    statusCounts.offline > 210
      ? "alert"
      : statusCounts.stale > 320
        ? "watch"
        : "info";

  return {
    id: `trace-${Date.now()}`,
    time: formatShortTime(new Date()),
    title,
    detail: buildTraceDetail(title, statusCounts),
    severity,
    primary: currentPoint.thisYear,
    secondary: currentPoint.lastYear
  };
}

function clampStatusCounts(live: number, stale: number): StatusCounts {
  const nextLive = clamp(live, 12, 48);
  const nextStale = clamp(stale, 240, 360);
  const nextOffline = Math.max(80, totalNodes - nextLive - nextStale);
  const overflow = nextLive + nextStale + nextOffline - totalNodes;

  return {
    live: nextLive,
    stale: nextStale,
    offline: nextOffline - Math.max(overflow, 0)
  };
}

export function createInitialDashboardData(): DashboardData {
  return {
    lastUpdated: formatTimestamp(new Date()),
    statusCounts: {
      live: 23,
      stale: 313,
      offline: 202
    },
    nodeHealth: baseNodeHealth,
    userTrend: months.map((month, index) => ({
      month,
      thisYear: baseThisYear[index],
      lastYear: baseLastYear[index]
    })),
    timelineTraces: buildInitialTimelineTraces()
  };
}

export function advanceDashboardData(current: DashboardData): DashboardData {
  const nextStatusCounts = clampStatusCounts(
    nudge(current.statusCounts.live, 3, 12, 48),
    nudge(current.statusCounts.stale, 12, 240, 360)
  );

  const nodeHealth = current.nodeHealth.map((row, index) => {
    const nextLive = nudge(row.live, index === 0 ? 6 : 14, 8, 140);
    const nextStale = nudge(row.stale, 18, 18, 190);
    const maxOffline = Math.max(18, 322 - nextLive - nextStale);

    return {
      ...row,
      live: nextLive,
      stale: nextStale,
      offline: clamp(nudge(row.offline, 14, 18, 120), 18, maxOffline)
    };
  });

  const userTrend = current.userTrend.map((point, index) => ({
    ...point,
    thisYear: nudge(point.thisYear, index >= 4 ? 1800 : 1100, 4000, 32000),
    lastYear: nudge(point.lastYear, index >= 4 ? 2000 : 1200, 3000, 28000)
  }));

  const timelineTraces = [
    buildNextTrace(nextStatusCounts, userTrend),
    ...current.timelineTraces
  ].slice(0, 10);

  return {
    lastUpdated: formatTimestamp(new Date()),
    statusCounts: nextStatusCounts,
    nodeHealth,
    userTrend,
    timelineTraces
  };
}
