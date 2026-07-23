"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import type { AssetMixRow } from "@/lib/types";

const COLORS = ["#b2ff9e", "#6fdc8c", "#ffcb6b", "#ff8a80", "#5bd5ff", "#d5b3ff"];

export function AllocationChart({ data }: { data: AssetMixRow[] }) {
  if (data.length === 0) {
    return <div className="flex h-60 items-center justify-center rounded-2xl border border-dashed border-white/15 px-4 text-center text-sm text-ink/60 sm:h-72">No asset allocation data yet. Use manual entry or broker sync.</div>;
  }

  return (
    <div className="h-60 w-full sm:h-72">
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" innerRadius={52} outerRadius={82} paddingAngle={4}>
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}