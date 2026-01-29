
export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const getDaysInYear = (year: number): Date[] => {
  const dates: Date[] = [];
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);
  
  const current = new Date(start);
  while (current <= end) {
    dates.push(new Date(current));
    current.setDate(current.getDate() + 1);
  }
  return dates;
};

export const getLast365Days = (): Date[] => {
  const dates: Date[] = [];
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - 364);

  const current = new Date(start);
  while (current <= end) {
    dates.push(new Date(current));
    current.setDate(current.getDate() + 1);
  }
  return dates;
};

export const getMonthLabels = (dates: Date[]) => {
  const labels: { name: string; index: number }[] = [];
  let currentMonth = -1;

  dates.forEach((date, index) => {
    if (date.getMonth() !== currentMonth && index % 7 === 0) {
      currentMonth = date.getMonth();
      labels.push({
        name: date.toLocaleString('default', { month: 'short' }),
        index: Math.floor(index / 7)
      });
    }
  });

  return labels;
};

export const getDurationHours = (start: string, end: string): number => {
  const [startH, startM] = start.split(':').map(Number);
  const [endH, endM] = end.split(':').map(Number);
  const startTotal = startH * 60 + startM;
  const endTotal = endH * 60 + endM;
  let diff = endTotal - startTotal;
  // Handle overnight slots if necessary, though usually protocols stay within day
  if (diff < 0) diff += 1440; 
  return diff / 60;
};
