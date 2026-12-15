'use client';

import { useEffect, useState } from 'react';
import { type ContributionDay } from '@/lib/github';

interface HeatmapProps {
  contributions: ContributionDay[];
  accent: string;
}

interface WeekGroup {
  key: string;
  days: ContributionDay[];
}

function groupByWeek(days: ContributionDay[]): WeekGroup[] {
  if (days.length === 0) return [];
  // Sort descending by date (newest first), GitHub's API returns oldest-first typically
  const sorted = [...days].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const weeks: WeekGroup[] = [];
  let currentWeek: ContributionDay[] = [];
  let currentWeekKey: string | null = null;

  for (const day of sorted) {
    const d = new Date(day.date + 'T00:00:00');
    // Get the Sunday of this week
    const dayOfWeek = d.getDay();
    const sunday = new Date(d);
    sunday.setDate(d.getDate() - dayOfWeek);
    const key = sunday.toDateString();
    if (key !== currentWeekKey) {
      if (currentWeek.length > 0) weeks.push({ key: currentWeekKey!, days: currentWeek });
      currentWeek = [];
      currentWeekKey = key;
    }
    currentWeek.push(day);
  }
  if (currentWeek.length > 0) weeks.push({ key: currentWeekKey!, days: currentWeek });
  return weeks;
}

export default function Heatmap({ contributions, accent }: HeatmapProps) {
  const [weeks, setWeeks] = useState<WeekGroup[]>([]);

  useEffect(() => {
    if (contributions.length > 0) {
      setWeeks(groupByWeek(contributions));
    }
  }, [contributions]);

  const total = contributions.reduce((sum, d) => sum + d.count, 0);

  return (
    <section className="rounded border border-white/10 bg-white/4 p-6 shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-mono text-40 uppercase tracking-wider">contributions</h3>
        <p className="text-lg font-display font-800 text-92">{total}+</p>
      </div>
      {weeks.length === 0 ? (
        <div className="h-24 flex items-center justify-center rounded bg-white/3">
          <p className="text-[11px] font-mono text-64">No contribution data available</p>
        </div>
      ) : (
        <div className="flex items-end gap-1">
          {weeks.map((week) => (
            <div key={week.key} className="flex flex-col-reverse gap-0.5">
              {week.days.map((day) => (
                <div
                  key={day.date}
                  className="w-2 h-2 rounded-sm"
                  role="img"
                  aria-label={`${day.count} contribution${day.count !== 1 ? 's' : ''} on ${day.date}`}
                  style={{
                    backgroundColor: day.count > 0 ? accent : '#161b19',
                    opacity: day.count > 0 ? 0.9 : 1,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
