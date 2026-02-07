'use client';

import { useState } from 'react';
import MonthView from '@/components/calendar/MonthView';
import DayDetail from '@/components/calendar/DayDetail';

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  return (
    <div className="pb-20">
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-2xl font-heading font-bold text-text-primary">
          📅 Calendar
        </h1>
      </div>

      <MonthView onDayClick={setSelectedDate} />

      <DayDetail
        date={selectedDate}
        onClose={() => setSelectedDate(null)}
      />

      {/* Legend — colors match getDotColor in MonthView */}
      <div className="px-4 mt-4 flex justify-center gap-4 text-xs text-text-secondary">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#00B894' }} />
          <span>100%</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#FDCB6E' }} />
          <span>50-99%</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#FF6B6B' }} />
          <span>1-49%</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#DDD' }} />
          <span>0%</span>
        </div>
      </div>
    </div>
  );
}
