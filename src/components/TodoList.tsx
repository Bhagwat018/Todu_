import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '../theme/colors';
import { Todo } from '../types/todo';
import { TodoItem } from './TodoItem';
import { EmptyState } from './EmptyState';
import { triggerHaptic } from '../utils/helpers';

interface TodoListProps {
  theme: AppTheme;
  todos: Todo[];
  hasAnyTodos: boolean;
  isSearching: boolean;
  hasFilterActive: boolean;
  onToggleComplete: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
  onClearCompleted: () => void;
  onResetFilters: () => void;
  onOpenAddModal: () => void;
}

export const TodoList: React.FC<TodoListProps> = ({
  theme,
  todos,
  hasAnyTodos,
  isSearching,
  hasFilterActive,
  onToggleComplete,
  onEdit,
  onDelete,
  onClearCompleted,
  onResetFilters,
  onOpenAddModal,
}) => {
  const completedCount = todos.filter((t) => t.completed).length;

  const handleClear = () => {
    triggerHaptic('warning');
    onClearCompleted();
  };

  const renderHeader = () => {
    if (!hasAnyTodos) return null;

    return (
      <View style={styles.listHeaderRow}>
        <View style={styles.titleWithBadge}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Tasks</Text>
          <View style={[styles.countBadge, { backgroundColor: theme.surfaceSecondary }]}>
            <Text style={[styles.countText, { color: theme.primaryLight }]}>{todos.length}</Text>
          </View>
        </View>

        {completedCount > 0 && (
          <TouchableOpacity
            style={[styles.clearBtn, { borderColor: theme.surfaceBorder }]}
            onPress={handleClear}
            activeOpacity={0.7}
          >
            <Ionicons name="trash-bin-outline" size={13} color={theme.danger} />
            <Text style={[styles.clearText, { color: theme.danger }]}>Clear Completed</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const renderEmpty = () => {
    if (!hasAnyTodos) {
      return <EmptyState theme={theme} type="no_tasks" onAction={onOpenAddModal} />;
    }
    if (isSearching) {
      return <EmptyState theme={theme} type="no_search" onAction={onResetFilters} />;
    }
    if (hasFilterActive) {
      return <EmptyState theme={theme} type="no_filter" onAction={onResetFilters} />;
    }
    return <EmptyState theme={theme} type="no_tasks" onAction={onOpenAddModal} />;
  };

  return (
    <FlatList
      data={todos}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TodoItem
          theme={theme}
          todo={item}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )}
      ListHeaderComponent={renderHeader}
      ListEmptyComponent={renderEmpty}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  listHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    marginTop: 4,
  },
  titleWithBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  countBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  countText: {
    fontSize: 12,
    fontWeight: '700',
  },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
    gap: 4,
  },
  clearText: {
    fontSize: 11.5,
    fontWeight: '600',
  },
});
