import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getRiskColor(level: string): string {
  switch (level.toLowerCase()) {
    case 'low': return '#10B981';
    case 'medium': return '#F59E0B';
    case 'high': return '#EF4444';
    default: return '#6366F1';
  }
}

export function getEmotionEmoji(emotion: string): string {
  const map: Record<string, string> = {
    happiness: '😊',
    joy: '😊',
    sadness: '😢',
    anger: '😠',
    fear: '😨',
    surprise: '😲',
    disgust: '🤢',
    neutral: '😐',
    anxiety: '😰',
    love: '❤️',
  };
  return map[emotion.toLowerCase()] || '😐';
}

export function getEmotionColor(emotion: string): string {
  const map: Record<string, string> = {
    happiness: '#10B981',
    joy: '#10B981',
    sadness: '#6366F1',
    anger: '#EF4444',
    fear: '#F59E0B',
    surprise: '#8B5CF6',
    disgust: '#F97316',
    neutral: '#6B7280',
    anxiety: '#F59E0B',
    love: '#EC4899',
  };
  return map[emotion.toLowerCase()] || '#6366F1';
}
