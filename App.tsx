import React, { useState, useEffect, useMemo } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  StatusBar as RNStatusBar,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import {
  DarkTheme,
  LightTheme,
  AppTheme,
  CATEGORIES,
} from './src/theme/colors';
import {
  Todo,
  CategoryId,
  Priority,
  FilterStatus,
  SortBy,
  ThemeMode,
} from './src/types/todo';
import {
  loadStoredTodos,
  saveStoredTodos,
  loadStoredTheme,
  saveStoredTheme,
} from './src/storage/todoStorage';
import { generateId, triggerHaptic } from './src/utils/helpers';
import { Header } from './src/components/Header';
import { StatsCard } from './src/components/StatsCard';
import { SearchBar } from './src/components/SearchBar';
import { CategoryPicker } from './src/components/CategoryPicker';
import { FilterBar } from './src/components/FilterBar';
import { TodoList } from './src/components/TodoList';
import { AddTodoModal } from './src/components/AddTodoModal';
import { DeleteConfirmModal } from './src/components/DeleteConfirmModal';

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [activeFilter, setActiveFilter] = useState<FilterStatus>('all');
  const [sortBy, setSortBy] = useState<SortBy>('newest');

  // Modals state
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [deleteConfirmState, setDeleteConfirmState] = useState<{
    visible: boolean;
    mode: 'single' | 'clear_completed';
    todoId?: string;
  }>({
    visible: false,
    mode: 'single',
  });

  const theme: AppTheme = themeMode === 'dark' ? DarkTheme : LightTheme;

  // 1. Initial Load from AsyncStorage
  useEffect(() => {
    const initApp = async () => {
      const [savedTodos, savedTheme] = await Promise.all([
        loadStoredTodos(),
        loadStoredTheme(),
      ]);
      setTodos(savedTodos);
      setThemeMode(savedTheme);
      setIsLoaded(true);
    };
    initApp();
  }, []);

  // 2. Persist Todos whenever modified
  useEffect(() => {
    if (isLoaded) {
      saveStoredTodos(todos);
    }
  }, [todos, isLoaded]);

  // Toggle Theme
  const handleToggleTheme = () => {
    const nextMode = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(nextMode);
    saveStoredTheme(nextMode);
  };

  // Toggle Search Bar
  const handleToggleSearch = () => {
    if (isSearchVisible) {
      setSearchQuery('');
    }
    setIsSearchVisible((prev) => !prev);
  };

  // Add / Edit Save Handler
  const handleSaveTodo = (data: {
    title: string;
    description: string;
    categoryId: CategoryId;
    priority: Priority;
    dueDate?: string;
  }) => {
    if (editingTodo) {
      // Edit existing
      setTodos((prev) =>
        prev.map((t) =>
          t.id === editingTodo.id
            ? {
                ...t,
                title: data.title,
                description: data.description,
                categoryId: data.categoryId,
                priority: data.priority,
                dueDate: data.dueDate,
              }
            : t
        )
      );
      setEditingTodo(null);
    } else {
      // Add new
      const newTodo: Todo = {
        id: generateId(),
        title: data.title,
        description: data.description || undefined,
        completed: false,
        categoryId: data.categoryId,
        priority: data.priority,
        dueDate: data.dueDate,
        createdAt: Date.now(),
      };
      setTodos((prev) => [newTodo, ...prev]);
    }
  };

  // Toggle Todo Complete
  const handleToggleComplete = (id: string) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              completed: !t.completed,
              completedAt: !t.completed ? Date.now() : undefined,
            }
          : t
      )
    );
  };

  // Open Edit Modal
  const handleEditTodo = (todo: Todo) => {
    setEditingTodo(todo);
    setIsAddModalVisible(true);
  };

  // Delete Handlers
  const handlePromptDelete = (id: string) => {
    setDeleteConfirmState({
      visible: true,
      mode: 'single',
      todoId: id,
    });
  };

  const handlePromptClearCompleted = () => {
    setDeleteConfirmState({
      visible: true,
      mode: 'clear_completed',
    });
  };

  const handleConfirmDelete = () => {
    if (deleteConfirmState.mode === 'single' && deleteConfirmState.todoId) {
      setTodos((prev) => prev.filter((t) => t.id !== deleteConfirmState.todoId));
    } else if (deleteConfirmState.mode === 'clear_completed') {
      setTodos((prev) => prev.filter((t) => !t.completed));
    }
    setDeleteConfirmState({ visible: false, mode: 'single' });
  };

  // Sort toggle cycle
  const handleToggleSort = () => {
    const order: SortBy[] = ['newest', 'oldest', 'priority', 'due_date'];
    const currentIndex = order.indexOf(sortBy);
    const nextIndex = (currentIndex + 1) % order.length;
    setSortBy(order[nextIndex]);
  };

  // Reset Filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setActiveFilter('all');
  };

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId | 'all', number> = {
      all: todos.length,
      work: 0,
      personal: 0,
      study: 0,
      health: 0,
      shopping: 0,
      ideas: 0,
      other: 0,
    };
    todos.forEach((t) => {
      if (counts[t.categoryId] !== undefined) {
        counts[t.categoryId] += 1;
      } else {
        counts.other += 1;
      }
    });
    return counts;
  }, [todos]);

  // Priority mapping for sorting
  const priorityWeight: Record<Priority, number> = {
    high: 3,
    medium: 2,
    low: 1,
  };

  // Filtered and Sorted Todos
  const filteredTodos = useMemo(() => {
    return todos
      .filter((t) => {
        // 1. Search Query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesTitle = t.title.toLowerCase().includes(q);
          const matchesDesc = t.description?.toLowerCase().includes(q);
          const matchesCategory = CATEGORIES[t.categoryId]?.name.toLowerCase().includes(q);
          if (!matchesTitle && !matchesDesc && !matchesCategory) {
            return false;
          }
        }

        // 2. Category Filter
        if (selectedCategory !== 'all' && t.categoryId !== selectedCategory) {
          return false;
        }

        // 3. Status Filter
        if (activeFilter === 'active' && t.completed) return false;
        if (activeFilter === 'completed' && !t.completed) return false;
        if (activeFilter === 'high_priority' && t.priority !== 'high') return false;

        return true;
      })
      .sort((a, b) => {
        // Keep active tasks above completed tasks by default
        if (a.completed !== b.completed) {
          return a.completed ? 1 : -1;
        }

        if (sortBy === 'newest') {
          return b.createdAt - a.createdAt;
        }
        if (sortBy === 'oldest') {
          return a.createdAt - b.createdAt;
        }
        if (sortBy === 'priority') {
          return priorityWeight[b.priority] - priorityWeight[a.priority];
        }
        if (sortBy === 'due_date') {
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        }
        return 0;
      });
  }, [todos, searchQuery, selectedCategory, activeFilter, sortBy]);

  const totalTasks = todos.length;
  const completedTasks = todos.filter((t) => t.completed).length;
  const highPriorityTasks = todos.filter((t) => t.priority === 'high' && !t.completed).length;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        {/* Header */}
        <Header
          theme={theme}
          onToggleTheme={handleToggleTheme}
          isSearchVisible={isSearchVisible}
          onToggleSearch={handleToggleSearch}
          onOpenAddModal={() => {
            setEditingTodo(null);
            setIsAddModalVisible(true);
          }}
        />

        {/* Productivity Stats Card */}
        <StatsCard
          theme={theme}
          total={totalTasks}
          completed={completedTasks}
          highPriority={highPriorityTasks}
        />

        {/* Expandable Search Bar */}
        {isSearchVisible && (
          <SearchBar
            theme={theme}
            query={searchQuery}
            onChangeQuery={setSearchQuery}
            resultCount={filteredTodos.length}
          />
        )}

        {/* Category Filter Chips */}
        <CategoryPicker
          theme={theme}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          categoryCounts={categoryCounts}
        />

        {/* Filter and Sort Bar */}
        <FilterBar
          theme={theme}
          activeFilter={activeFilter}
          onSelectFilter={setActiveFilter}
          sortBy={sortBy}
          onToggleSort={handleToggleSort}
        />

        {/* Main List */}
        <TodoList
          theme={theme}
          todos={filteredTodos}
          hasAnyTodos={todos.length > 0}
          isSearching={searchQuery.length > 0}
          hasFilterActive={selectedCategory !== 'all' || activeFilter !== 'all'}
          onToggleComplete={handleToggleComplete}
          onEdit={handleEditTodo}
          onDelete={handlePromptDelete}
          onClearCompleted={handlePromptClearCompleted}
          onResetFilters={handleResetFilters}
          onOpenAddModal={() => {
            setEditingTodo(null);
            setIsAddModalVisible(true);
          }}
        />

        {/* Floating Action Button (FAB) */}
        <TouchableOpacity
          style={styles.fab}
          onPress={() => {
            triggerHaptic('medium');
            setEditingTodo(null);
            setIsAddModalVisible(true);
          }}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={theme.primaryGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.fabGradient}
          >
            <Ionicons name="add" size={30} color="#FFFFFF" />
          </LinearGradient>
        </TouchableOpacity>

        {/* Add/Edit Modal */}
        <AddTodoModal
          theme={theme}
          visible={isAddModalVisible}
          onClose={() => {
            setIsAddModalVisible(false);
            setEditingTodo(null);
          }}
          onSave={handleSaveTodo}
          initialTodo={editingTodo}
        />

        {/* Delete Confirmation Modal */}
        <DeleteConfirmModal
          theme={theme}
          visible={deleteConfirmState.visible}
          title={
            deleteConfirmState.mode === 'clear_completed'
              ? 'Clear All Completed?'
              : 'Delete Task?'
          }
          message={
            deleteConfirmState.mode === 'clear_completed'
              ? 'This will permanently remove all completed tasks.'
              : 'Are you sure you want to delete this task? This cannot be undone.'
          }
          onClose={() => setDeleteConfirmState({ visible: false, mode: 'single' })}
          onConfirm={handleConfirmDelete}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    position: 'relative',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 12,
    elevation: 8,
  },
  fabGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
