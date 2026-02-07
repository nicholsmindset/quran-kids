'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useAppStore } from '@/lib/store';
import { format, parseISO } from 'date-fns';
import { CATEGORY_INFO } from '@/lib/constants';
import Card from '@/components/ui/Card';

export default function WeeklyReport() {
  const weeklyStats = useAppStore((s) => s.getWeeklyStats());
  const streak = useAppStore((s) => s.streak);

  const barData = weeklyStats.days.map(d => ({
    name: format(parseISO(d.date), 'EEE'),
    percentage: d.percentage,
  }));

  const pieData = Object.entries(weeklyStats.categoryBreakdown)
    .filter(([_, val]) => val.total > 0)
    .map(([cat, val]) => ({
      name: CATEGORY_INFO[cat]?.label || cat,
      value: val.total > 0 ? Math.round((val.completed / val.total) * 100) : 0,
      color: CATEGORY_INFO[cat]?.color || '#6C5CE7',
    }));

  return (
    <div className="space-y-4">
      {/* Weekly bar chart */}
      <Card>
        <h3 className="font-heading font-bold text-text-primary mb-3">
          Weekly Overview
        </h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value: number) => `${value}%`}
                contentStyle={{ borderRadius: '12px', fontSize: '14px' }}
              />
              <Bar
                dataKey="percentage"
                fill="#6C5CE7"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-between text-sm text-text-secondary mt-2">
          <span>{weeklyStats.perfectDays}/7 perfect days</span>
          <span>🔥 Streak: {streak.currentStreak}</span>
        </div>
      </Card>

      {/* Category breakdown */}
      <Card>
        <h3 className="font-heading font-bold text-text-primary mb-3">
          Category Breakdown
        </h3>
        {pieData.length > 0 ? (
          <>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => `${value}%`}
                    contentStyle={{ borderRadius: '12px', fontSize: '14px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-3 mt-2">
              {pieData.map((d) => (
                <div key={d.name} className="flex items-center gap-1.5">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: d.color }}
                  />
                  <span className="text-xs font-body text-text-secondary">
                    {d.name}: {d.value}%
                  </span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="text-sm text-text-secondary text-center py-4">
            No data yet. Check back after some activity!
          </p>
        )}
      </Card>
    </div>
  );
}
