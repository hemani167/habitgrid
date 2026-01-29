
import React, { useMemo } from 'react';
import { getLast365Days, formatDate, getMonthLabels } from '../utils';
import { Difficulty } from '../types';

interface HeatmapProps {
  completions: Record<string, number>;
  intensityMap?: Record<string, Difficulty>;
  totalExpected?: number;
  size?: 'sm' | 'md';
  onCellClick?: (date: string) => void; // New prop for navigation
}

const Heatmap: React.FC<HeatmapProps> = ({ completions, intensityMap, totalExpected = 1, size = 'md', onCellClick }) => {
  const dates = useMemo(() => getLast365Days(), []);
  const monthLabels = useMemo(() => getMonthLabels(dates), [dates]);

  const getColorClass = (count: number, dateStr: string) => {
    if (count === 0) return 'bg-zinc-800';

    if (intensityMap && intensityMap[dateStr]) {
      const diff = intensityMap[dateStr];
      if (diff === 'low') return 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.3)]';
      if (diff === 'medium') return 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.3)]';
      if (diff === 'high') return 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.3)]';
    }

    const ratio = count / totalExpected;
    if (ratio <= 0.25) return 'bg-emerald-900';
    if (ratio <= 0.5) return 'bg-emerald-700';
    if (ratio <= 0.75) return 'bg-emerald-500';
    return 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.3)]';
  };

  const weeks: Date[][] = [];
  let currentWeek: Date[] = [];
  
  dates.forEach((date) => {
    currentWeek.push(date);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });
  if (currentWeek.length > 0) weeks.push(currentWeek);

  const cellSize = size === 'sm' ? 'w-2.5 h-2.5' : 'w-3 h-3';
  const cellGap = size === 'sm' ? 'gap-0.5' : 'gap-1';

  return (
    <div className={`flex flex-col ${cellGap} overflow-x-auto pb-2 custom-scrollbar`}>
      <div className={`flex ${cellGap}`}>
        <div className={`flex flex-col ${cellGap} pr-2 text-[8px] text-zinc-500 mt-4`}>
          <div className="h-2.5 leading-none">M</div>
          <div className="h-2.5"></div>
          <div className="h-2.5 leading-none">W</div>
          <div className="h-2.5"></div>
          <div className="h-2.5 leading-none">F</div>
        </div>

        <div className="flex flex-col">
          <div className="relative h-4 w-full">
            {monthLabels.map((label, idx) => (
              <span 
                key={`${label.name}-${idx}`} 
                className="absolute text-[8px] text-zinc-600 whitespace-nowrap"
                style={{ left: `${label.index * (size === 'sm' ? 12 : 16)}px` }}
              >
                {label.name}
              </span>
            ))}
          </div>

          <div className={`flex ${cellGap}`}>
            {weeks.map((week, weekIdx) => (
              <div key={weekIdx} className={`flex flex-col ${cellGap}`}>
                {week.map((date) => {
                  const dateStr = formatDate(date);
                  const count = completions[dateStr] || 0;
                  return (
                    <div
                      key={dateStr}
                      title={`${dateStr}: ${count} entries`}
                      onClick={() => onCellClick?.(dateStr)}
                      className={`${cellSize} rounded-sm transition-all duration-300 cursor-pointer hover:scale-125 hover:z-10 ring-white/20 hover:ring-1 ${getColorClass(count, dateStr)}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Heatmap;
