import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme, CATEGORIES, PRIORITY_CONFIG } from '../theme/colors';
import { CategoryId, Priority, Todo } from '../types/todo';
import { triggerHaptic } from '../utils/helpers';

interface AddTodoModalProps {
  theme: AppTheme;
  visible: boolean;
  onClose: () => void;
  onSave: (data: {
    title: string;
    description: string;
    categoryId: CategoryId;
    priority: Priority;
    dueDate?: string;
  }) => void;
  initialTodo?: Todo | null;
}

export const AddTodoModal: React.FC<AddTodoModalProps> = ({
  theme,
  visible,
  onClose,
  onSave,
  initialTodo,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState<CategoryId>('work');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDateType, setDueDateType] = useState<'none' | 'today' | 'tomorrow' | 'week'>('none');
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialTodo) {
      setTitle(initialTodo.title);
      setDescription(initialTodo.description || '');
      setCategoryId(initialTodo.categoryId);
      setPriority(initialTodo.priority);

      if (initialTodo.dueDate) {
        const date = new Date(initialTodo.dueDate);
        const now = new Date();
        if (date.getDate() === now.getDate() && date.getMonth() === now.getMonth()) {
          setDueDateType('today');
        } else {
          setDueDateType('tomorrow');
        }
      } else {
        setDueDateType('none');
      }
    } else {
      setTitle('');
      setDescription('');
      setCategoryId('work');
      setPriority('medium');
      setDueDateType('none');
      setError('');
    }
  }, [initialTodo, visible]);

  const handleSave = () => {
    if (!title.trim()) {
      setError('Please enter a task title');
      triggerHaptic('warning');
      return;
    }

    let calculatedDueDate: string | undefined = undefined;
    const now = new Date();
    if (dueDateType === 'today') {
      calculatedDueDate = now.toISOString();
    } else if (dueDateType === 'tomorrow') {
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      calculatedDueDate = tomorrow.toISOString();
    } else if (dueDateType === 'week') {
      const nextWeek = new Date(now);
      nextWeek.setDate(nextWeek.getDate() + 7);
      calculatedDueDate = nextWeek.toISOString();
    }

    triggerHaptic('success');
    onSave({
      title: title.trim(),
      description: description.trim(),
      categoryId,
      priority,
      dueDate: calculatedDueDate,
    });
    onClose();
  };

  const categoryKeys = Object.keys(CATEGORIES) as CategoryId[];
  const priorities: Priority[] = ['high', 'medium', 'low'];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={[styles.modalBackdrop, { backgroundColor: theme.overlay }]}
      >
        <View
          style={[
            styles.modalContent,
            {
              backgroundColor: theme.surface,
              borderColor: theme.surfaceBorder,
            },
          ]}
        >
          {/* Header */}
          <View style={styles.headerRow}>
            <View>
              <Text style={[styles.modalTitle, { color: theme.text }]}>
                {initialTodo ? 'Edit Task' : 'New Task'}
              </Text>
              <Text style={[styles.modalSubtitle, { color: theme.textMuted }]}>
                {initialTodo ? 'Make updates to your task' : 'What do you want to accomplish?'}
              </Text>
            </View>
            <TouchableOpacity
              onPress={onClose}
              style={[styles.closeButton, { backgroundColor: theme.surfaceSecondary }]}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="close" size={20} color={theme.text} />
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollBody}
          >
            {/* Title Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>Task Title *</Text>
              <TextInput
                style={[
                  styles.textInput,
                  {
                    backgroundColor: theme.surfaceSecondary,
                    borderColor: error ? theme.danger : theme.surfaceBorder,
                    color: theme.text,
                  },
                ]}
                placeholder="e.g., Complete quarterly review"
                placeholderTextColor={theme.textMuted}
                value={title}
                onChangeText={(text) => {
                  setTitle(text);
                  if (error) setError('');
                }}
                autoFocus={!initialTodo}
              />
              {error ? <Text style={styles.errorText}>{error}</Text> : null}
            </View>

            {/* Description Input */}
            <View style={styles.inputGroup}>
              <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>Notes / Subtasks (Optional)</Text>
              <TextInput
                style={[
                  styles.textArea,
                  {
                    backgroundColor: theme.surfaceSecondary,
                    borderColor: theme.surfaceBorder,
                    color: theme.text,
                  },
                ]}
                placeholder="Add more details, links, or notes..."
                placeholderTextColor={theme.textMuted}
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>

            {/* Category Selector */}
            <View style={styles.inputGroup}>
              <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>Category</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoryChipsRow}
              >
                {categoryKeys.map((catId) => {
                  const cat = CATEGORIES[catId];
                  const isSelected = categoryId === catId;
                  return (
                    <TouchableOpacity
                      key={catId}
                      style={[
                        styles.categoryChip,
                        {
                          backgroundColor: isSelected ? cat.color : theme.surfaceSecondary,
                          borderColor: isSelected ? cat.color : theme.surfaceBorder,
                        },
                      ]}
                      onPress={() => {
                        triggerHaptic('light');
                        setCategoryId(catId);
                      }}
                      activeOpacity={0.7}
                    >
                      <Ionicons
                        name={cat.icon as any}
                        size={14}
                        color={isSelected ? '#FFFFFF' : cat.color}
                      />
                      <Text
                        style={[
                          styles.categoryChipText,
                          {
                            color: isSelected ? '#FFFFFF' : theme.text,
                            fontWeight: isSelected ? '700' : '500',
                          },
                        ]}
                      >
                        {cat.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            {/* Priority Selector */}
            <View style={styles.inputGroup}>
              <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>Priority</Text>
              <View style={styles.priorityRow}>
                {priorities.map((p) => {
                  const cfg = PRIORITY_CONFIG[p];
                  const isSelected = priority === p;
                  return (
                    <TouchableOpacity
                      key={p}
                      style={[
                        styles.priorityButton,
                        {
                          backgroundColor: isSelected ? cfg.color : theme.surfaceSecondary,
                          borderColor: isSelected ? cfg.color : theme.surfaceBorder,
                        },
                      ]}
                      onPress={() => {
                        triggerHaptic('light');
                        setPriority(p);
                      }}
                      activeOpacity={0.7}
                    >
                      <Ionicons
                        name={cfg.icon as any}
                        size={15}
                        color={isSelected ? '#FFFFFF' : cfg.color}
                      />
                      <Text
                        style={[
                          styles.priorityText,
                          {
                            color: isSelected ? '#FFFFFF' : theme.text,
                            fontWeight: isSelected ? '700' : '500',
                          },
                        ]}
                      >
                        {cfg.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Due Date Chips */}
            <View style={styles.inputGroup}>
              <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>Due Date</Text>
              <View style={styles.dueDateRow}>
                {[
                  { id: 'none', label: 'No Date' },
                  { id: 'today', label: 'Today' },
                  { id: 'tomorrow', label: 'Tomorrow' },
                  { id: 'week', label: 'In 1 Week' },
                ].map((item) => {
                  const isSelected = dueDateType === item.id;
                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.dueDateChip,
                        {
                          backgroundColor: isSelected ? theme.primary : theme.surfaceSecondary,
                          borderColor: isSelected ? theme.primaryLight : theme.surfaceBorder,
                        },
                      ]}
                      onPress={() => {
                        triggerHaptic('light');
                        setDueDateType(item.id as any);
                      }}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[
                          styles.dueDateText,
                          {
                            color: isSelected ? '#FFFFFF' : theme.textSecondary,
                            fontWeight: isSelected ? '700' : '500',
                          },
                        ]}
                      >
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </ScrollView>

          {/* Action Buttons */}
          <View style={styles.footerRow}>
            <TouchableOpacity
              style={[styles.cancelBtn, { borderColor: theme.surfaceBorder }]}
              onPress={onClose}
              activeOpacity={0.7}
            >
              <Text style={[styles.cancelText, { color: theme.textSecondary }]}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.saveBtn}
              onPress={handleSave}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={theme.primaryGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.saveGradient}
              >
                <Ionicons name="checkmark" size={18} color="#FFFFFF" />
                <Text style={styles.saveText}>
                  {initialTodo ? 'Save Changes' : 'Create Task'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderWidth: 1,
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'ios' ? 36 : 24,
    maxHeight: '90%',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  modalSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollBody: {
    paddingBottom: 10,
  },
  inputGroup: {
    marginBottom: 16,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  textInput: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 15,
    fontWeight: '500',
  },
  textArea: {
    height: 80,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500',
  },
  categoryChipsRow: {
    gap: 8,
    paddingVertical: 4,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 6,
  },
  categoryChipText: {
    fontSize: 13,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: 10,
  },
  priorityButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    gap: 6,
  },
  priorityText: {
    fontSize: 13,
  },
  dueDateRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  dueDateChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  dueDateText: {
    fontSize: 12.5,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 14,
  },
  cancelBtn: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: {
    fontSize: 15,
    fontWeight: '600',
  },
  saveBtn: {
    flex: 2,
    height: 48,
    borderRadius: 14,
    overflow: 'hidden',
  },
  saveGradient: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
