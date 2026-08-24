import { Todo } from '../types/todo';
import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
};

export const triggerHaptic = async (type: 'light' | 'medium' | 'success' | 'warning' = 'light') => {
  if (Platform.OS === 'web') return;
  try {
    switch (type) {
      case 'light':
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        break;
      case 'medium':
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        break;
      case 'success':
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        break;
      case 'warning':
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        break;
    }
  } catch {
    // Haptics not supported or permitted on this platform
  }
};

export const getGreeting = (): { greeting: string; icon: string } => {
  const hour = new Date().getHours();
  if (hour < 12) {
    return { greeting: 'Good Morning', icon: 'sunny-outline' };
  } else if (hour < 18) {
    return { greeting: 'Good Afternoon', icon: 'partly-sunny-outline' };
  } else {
    return { greeting: 'Good Evening', icon: 'moon-outline' };
  }
};

export const getFormattedToday = (): string => {
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  };
  return new Date().toLocaleDateString(undefined, options);
};

export const formatDueDate = (dateStr?: string): string => {
  if (!dateStr) return '';
  const now = new Date();
  const date = new Date(dateStr);

  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const isTomorrow =
    date.getDate() === tomorrow.getDate() &&
    date.getMonth() === tomorrow.getMonth() &&
    date.getFullYear() === tomorrow.getFullYear();

  if (isToday) return 'Today';
  if (isTomorrow) return 'Tomorrow';

  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
};

export const INITIAL_TODOS: Todo[] = [
  {
    id: 'sample-1',
    title: 'Design high-converting mobile landing page',
    description: 'Create Figma wireframes with dark glassmorphism aesthetic and interactive prototyping.',
    completed: false,
    priority: 'high',
    categoryId: 'work',
    dueDate: new Date().toISOString(),
    createdAt: Date.now() - 3600000 * 4,
  },
  {
    id: 'sample-2',
    title: 'Review React Native architecture & reanimated v3',
    description: 'Study custom layout animations, gesture handlers, and optimal FlatList rendering.',
    completed: false,
    priority: 'medium',
    categoryId: 'study',
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    createdAt: Date.now() - 3600000 * 3,
  },
  {
    id: 'sample-3',
    title: 'Morning 5km run & stretching routine',
    description: 'Cardio workout in the park and hydration track.',
    completed: true,
    priority: 'high',
    categoryId: 'health',
    dueDate: new Date().toISOString(),
    createdAt: Date.now() - 3600000 * 8,
    completedAt: Date.now() - 3600000 * 2,
  },
  {
    id: 'sample-4',
    title: 'Buy fresh groceries & matcha tea',
    description: 'Oat milk, avocados, berries, and ceremonial grade green tea.',
    completed: false,
    priority: 'low',
    categoryId: 'shopping',
    dueDate: new Date(Date.now() + 86400000 * 2).toISOString(),
    createdAt: Date.now() - 3600000 * 1,
  },
  {
    id: 'sample-5',
    title: 'Brainstorm AI side-project ideas',
    description: 'Autonomous agents for personal productivity & smart notification summaries.',
    completed: false,
    priority: 'medium',
    categoryId: 'ideas',
    createdAt: Date.now() - 3600000 * 12,
  },
];
