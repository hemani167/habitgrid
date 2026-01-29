
export type Difficulty = 'low' | 'medium' | 'high';

export interface Habit {
  id: string;
  name: string;
  color: string;
  createdAt: number;
}

export interface Completion {
  habitId: string;
  date: string; // YYYY-MM-DD
  slotId?: string; // Optional: specific time slot completion
  difficulty: Difficulty; // User input at time of completion
}

export interface TimeSlot {
  id: string;
  habitId: string;
  startTime: string; // HH:MM
  endTime: string;   // HH:MM
}

export type HeatmapData = Record<string, number>; // date -> count
