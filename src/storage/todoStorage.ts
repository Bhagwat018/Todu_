import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo, ThemeMode } from '../types/todo';
import { INITIAL_TODOS } from '../utils/helpers';

const TODOS_STORAGE_KEY = '@todu_app_tasks_v1';
const THEME_STORAGE_KEY = '@todu_app_theme_v1';

export const loadStoredTodos = async (): Promise<Todo[]> => {
  try {
    const rawData = await AsyncStorage.getItem(TODOS_STORAGE_KEY);
    if (rawData !== null) {
      const parsed = JSON.parse(rawData);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
    // If first launch, initialize with sample data
    await saveStoredTodos(INITIAL_TODOS);
    return INITIAL_TODOS;
  } catch (error) {
    console.error('Failed to load todos from AsyncStorage:', error);
    return INITIAL_TODOS;
  }
};

export const saveStoredTodos = async (todos: Todo[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Failed to save todos to AsyncStorage:', error);
  }
};

export const loadStoredTheme = async (): Promise<ThemeMode> => {
  try {
    const raw = await AsyncStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'light' || raw === 'dark') {
      return raw;
    }
    return 'dark'; // default to sleek dark mode
  } catch {
    return 'dark';
  }
};

export const saveStoredTheme = async (mode: ThemeMode): Promise<void> => {
  try {
    await AsyncStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch (error) {
    console.error('Failed to save theme to AsyncStorage:', error);
  }
};
