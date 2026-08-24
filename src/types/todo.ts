export type Priority = 'high' | 'medium' | 'low';

export type CategoryId = 'work' | 'personal' | 'study' | 'health' | 'shopping' | 'ideas' | 'other';

export interface Category {
  id: CategoryId;
  name: string;
  icon: string;
  color: string;
  gradient: [string, string];
}

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  categoryId: CategoryId;
  dueDate?: string;
  createdAt: number;
  completedAt?: number;
}

export type FilterStatus = 'all' | 'active' | 'completed' | 'high_priority';

export type SortBy = 'newest' | 'oldest' | 'priority' | 'due_date';

export type ThemeMode = 'dark' | 'light';
