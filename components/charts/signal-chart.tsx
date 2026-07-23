"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import type { RuleSignal } from "@/lib/types";

const SCORE_MAP = {
  green: 1,
  amber: 2,
  red: 3
} as const;

export function SignalChart({ signals }: { signals: RuleSignal[] }) {
  const data = signals.map((signal) => ({
    name: signal.title,
    score: SCORE_MAP[signal.severity]
  }));

  return (
    <div className="h-[26rem] w-full sm:h-80 lg:h-72">
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ left: 24, right: 12 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.08)" horizontal={false} />
          <XAxis type="number" domain={[0, 3]} tick={false} />
          <YAxis type="category" dataKey="name" width={96} tick={{ fill: "#d9f2e6", fontSize: 11 }} />
          <Tooltip />
          <Bar dataKey="score" fill="#ffcb6b" radius={[0, 8, 8, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}