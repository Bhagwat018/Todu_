import { Category, CategoryId, Priority } from '../types/todo';

export const DarkTheme = {
  mode: 'dark' as const,
  background: '#0B0F19',
  surface: '#151C2C',
  surfaceSecondary: '#1E2638',
  surfaceBorder: '#2A344D',
  card: 'rgba(21, 28, 44, 0.95)',
  cardBorder: 'rgba(99, 102, 241, 0.15)',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  primary: '#6366F1',
  primaryLight: '#818CF8',
  primaryGradient: ['#6366F1', '#8B5CF6', '#EC4899'] as [string, string, string],
  accentGradient: ['#3B82F6', '#2DD4BF'] as [string, string],
  cardGradient: ['#1A2234', '#151C2C'] as [string, string],
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  highlight: '#38BDF8',
  shadowColor: '#000000',
  overlay: 'rgba(0, 0, 0, 0.75)',
};

export const LightTheme = {
  mode: 'light' as const,
  background: '#F1F5F9',
  surface: '#FFFFFF',
  surfaceSecondary: '#F8FAFC',
  surfaceBorder: '#E2E8F0',
  card: '#FFFFFF',
  cardBorder: 'rgba(99, 102, 241, 0.12)',
  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  primary: '#4F46E5',
  primaryLight: '#6366F1',
  primaryGradient: ['#4F46E5', '#7C3AED', '#DB2777'] as [string, string, string],
  accentGradient: ['#2563EB', '#0D9488'] as [string, string],
  cardGradient: ['#FFFFFF', '#F8FAFC'] as [string, string],
  success: '#059669',
  warning: '#D97706',
  danger: '#DC2626',
  highlight: '#0284C7',
  shadowColor: '#64748B',
  overlay: 'rgba(15, 23, 42, 0.6)',
};

export type AppTheme = typeof DarkTheme | typeof LightTheme;

export const CATEGORIES: Record<CategoryId, Category> = {
  work: {
    id: 'work',
    name: 'Work',
    icon: 'briefcase',
    color: '#6366F1',
    gradient: ['#6366F1', '#4F46E5'],
  },
  personal: {
    id: 'personal',
    name: 'Personal',
    icon: 'person',
    color: '#EC4899',
    gradient: ['#EC4899', '#DB2777'],
  },
  study: {
    id: 'study',
    name: 'Study',
    icon: 'book',
    color: '#8B5CF6',
    gradient: ['#8B5CF6', '#7C3AED'],
  },
  health: {
    id: 'health',
    name: 'Health',
    icon: 'fitness',
    color: '#10B981',
    gradient: ['#10B981', '#059669'],
  },
  shopping: {
    id: 'shopping',
    name: 'Shopping',
    icon: 'cart',
    color: '#F59E0B',
    gradient: ['#F59E0B', '#D97706'],
  },
  ideas: {
    id: 'ideas',
    name: 'Ideas',
    icon: 'bulb',
    color: '#06B6D4',
    gradient: ['#06B6D4', '#0891B2'],
  },
  other: {
    id: 'other',
    name: 'General',
    icon: 'layers',
    color: '#94A3B8',
    gradient: ['#94A3B8', '#64748B'],
  },
};

export const PRIORITY_CONFIG: Record<Priority, { label: string; color: string; bg: string; icon: string }> = {
  high: {
    label: 'High',
    color: '#EF4444',
    bg: 'rgba(239, 68, 68, 0.15)',
    icon: 'flame',
  },
  medium: {
    label: 'Medium',
    color: '#F59E0B',
    bg: 'rgba(245, 158, 11, 0.15)',
    icon: 'alert-circle',
  },
  low: {
    label: 'Low',
    color: '#10B981',
    bg: 'rgba(16, 185, 129, 0.15)',
    icon: 'arrow-down-circle',
  },
};
