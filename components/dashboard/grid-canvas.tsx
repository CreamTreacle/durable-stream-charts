"use client";

import { useEffect, useRef } from "react";
import type { GridStack as GridStackInstance } from "gridstack";
import type { DashboardData, WidgetLayout } from "@/lib/mock-data";
import { DashboardWidget, type WidgetId } from "@/components/dashboard/widgets";

type GridCanvasProps = {
  layout: WidgetLayout[];
  data: DashboardData;
};

export function GridCanvas({ layout, data }: GridCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<GridStackInstance | null>(null);
  const rows = Math.max(...layout.map((item) => item.y + item.h));

  useEffect(() => {
    let mounted = true;
    let resizeObserver: ResizeObserver | null = null;

    const syncCellHeight = () => {
      if (!containerRef.current || !instanceRef.current) {
        return;
      }

      const gap = 8;
      const availableHeight = containerRef.current.clientHeight;
      const nextCellHeight = Math.max(
        44,
        Math.floor((availableHeight - gap * (rows - 1)) / rows)
      );

      instanceRef.current.cellHeight(nextCellHeight);
    };

    async function setupGrid() {
      if (!gridRef.current || instanceRef.current) {
        return;
      }

      const { GridStack } = await import("gridstack");
      if (!mounted || !gridRef.current) {
        return;
      }

      instanceRef.current = GridStack.init(
        {
          margin: 8,
          cellHeight: 56,
          column: 12,
          float: true,
          handle: ".grid-stack-item-content",
          resizable: {
            handles: "all"
          }
        },
        gridRef.current
      );

      syncCellHeight();
      resizeObserver = new ResizeObserver(syncCellHeight);
      if (containerRef.current) {
        resizeObserver.observe(containerRef.current);
      }
    }

    void setupGrid();

    return () => {
      mounted = false;
      resizeObserver?.disconnect();
      instanceRef.current?.destroy(false);
      instanceRef.current = null;
    };
  }, [rows]);

  return (
    <div ref={containerRef} className="h-full min-h-0 bg-white">
      <div className="space-y-2 md:hidden">
        {layout.map((item) => (
          <DashboardWidget key={item.id} id={item.id as WidgetId} data={data} />
        ))}
      </div>

      <div ref={gridRef} className="grid-stack hidden h-full md:block">
        {layout.map((item) => (
          <div
            key={item.id}
            className="grid-stack-item"
            {...{
              "gs-id": item.id,
              "gs-x": item.x,
              "gs-y": item.y,
              "gs-w": item.w,
              "gs-h": item.h
            }}
          >
            <div className="grid-stack-item-content dashboard-card">
              <DashboardWidget id={item.id as WidgetId} data={data} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
