import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme, CATEGORIES, PRIORITY_CONFIG } from '../theme/colors';
import { Todo } from '../types/todo';
import { formatDueDate, triggerHaptic } from '../utils/helpers';

interface TodoItemProps {
  theme: AppTheme;
  todo: Todo;
  onToggleComplete: (id: string) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({
  theme,
  todo,
  onToggleComplete,
  onEdit,
  onDelete,
}) => {
  const category = CATEGORIES[todo.categoryId] || CATEGORIES.other;
  const priority = PRIORITY_CONFIG[todo.priority] || PRIORITY_CONFIG.low;
  const formattedDate = formatDueDate(todo.dueDate);
  const isDueToday = formattedDate === 'Today';

  const handleToggle = () => {
    triggerHaptic(todo.completed ? 'light' : 'success');
    onToggleComplete(todo.id);
  };

  const handleEdit = () => {
    triggerHaptic('light');
    onEdit(todo);
  };

  const handleDelete = () => {
    triggerHaptic('warning');
    onDelete(todo.id);
  };

  return (
    <View
      style={[
        styles.cardContainer,
        {
          backgroundColor: theme.card,
          borderColor: todo.completed
            ? theme.surfaceBorder
            : theme.cardBorder,
          opacity: todo.completed ? 0.75 : 1,
        },
      ]}
    >
      <View style={styles.contentRow}>
        {/* Checkbox */}
        <TouchableOpacity
          style={[
            styles.checkbox,
            todo.completed
              ? [styles.checkboxChecked, { backgroundColor: theme.success, borderColor: theme.success }]
              : [styles.checkboxUnchecked, { borderColor: theme.surfaceBorder }],
          ]}
          onPress={handleToggle}
          activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          {todo.completed && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
        </TouchableOpacity>

        {/* Text & Meta info */}
        <View style={styles.detailsColumn}>
          <TouchableOpacity onPress={handleToggle} activeOpacity={0.8}>
            <Text
              style={[
                styles.title,
                { color: theme.text },
                todo.completed && [styles.titleCompleted, { color: theme.textMuted }],
              ]}
              numberOfLines={2}
            >
              {todo.title}
            </Text>

            {todo.description ? (
              <Text
                style={[
                  styles.description,
                  { color: theme.textSecondary },
                  todo.completed && { color: theme.textMuted },
                ]}
                numberOfLines={2}
              >
                {todo.description}
              </Text>
            ) : null}
          </TouchableOpacity>

          {/* Tags Row: Category, Priority, Due Date */}
          <View style={styles.tagsRow}>
            {/* Category Tag */}
            <View
              style={[
                styles.tag,
                { backgroundColor: `${category.color}15`, borderColor: `${category.color}40` },
              ]}
            >
              <Ionicons name={category.icon as any} size={11} color={category.color} />
              <Text style={[styles.tagText, { color: category.color }]}>{category.name}</Text>
            </View>

            {/* Priority Tag */}
            <View
              style={[
                styles.tag,
                { backgroundColor: priority.bg, borderColor: `${priority.color}40` },
              ]}
            >
              <Ionicons name={priority.icon as any} size={11} color={priority.color} />
              <Text style={[styles.tagText, { color: priority.color }]}>{priority.label}</Text>
            </View>

            {/* Due Date Tag (if present) */}
            {formattedDate ? (
              <View
                style={[
                  styles.tag,
                  {
                    backgroundColor: isDueToday ? 'rgba(239, 68, 68, 0.15)' : theme.surfaceSecondary,
                    borderColor: isDueToday ? 'rgba(239, 68, 68, 0.4)' : theme.surfaceBorder,
                  },
                ]}
              >
                <Ionicons
                  name="calendar-outline"
                  size={11}
                  color={isDueToday ? '#EF4444' : theme.textMuted}
                />
                <Text
                  style={[
                    styles.tagText,
                    { color: isDueToday ? '#EF4444' : theme.textSecondary },
                  ]}
                >
                  {formattedDate}
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        {/* Actions Column */}
        <View style={styles.actionsColumn}>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: theme.surfaceSecondary }]}
            onPress={handleEdit}
            activeOpacity={0.7}
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          >
            <Ionicons name="pencil" size={13} color={theme.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: theme.surfaceSecondary }]}
            onPress={handleDelete}
            activeOpacity={0.7}
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          >
            <Ionicons name="trash-outline" size={13} color={theme.danger} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxUnchecked: {
    backgroundColor: 'transparent',
  },
  checkboxChecked: {
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
  },
  detailsColumn: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
    letterSpacing: -0.2,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
  },
  description: {
    fontSize: 12.5,
    marginTop: 4,
    lineHeight: 17,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 1,
    gap: 4,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
  },
  actionsColumn: {
    flexDirection: 'column',
    gap: 6,
    justifyContent: 'flex-start',
  },
  actionBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
