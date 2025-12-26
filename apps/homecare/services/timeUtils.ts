import { TimeUnit } from '../types';

export const calculateNextDueDate = (lastPerformed: string, value: number, unit: TimeUnit): Date => {
  const date = new Date(lastPerformed);
  if (isNaN(date.getTime())) return new Date(); // Fallback

  switch (unit) {
    case 'days':
      date.setDate(date.getDate() + value);
      break;
    case 'months':
      date.setMonth(date.getMonth() + value);
      break;
    case 'years':
      date.setFullYear(date.getFullYear() + value);
      break;
  }
  return date;
};

export const getDaysRemaining = (dueDate: Date): number => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dueDate);
  target.setHours(0, 0, 0, 0);
  
  const diffTime = target.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export const formatDateThai = (date: Date): string => {
  return new Intl.DateTimeFormat('th-TH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
};
