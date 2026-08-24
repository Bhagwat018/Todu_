import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '../theme/colors';

interface EmptyStateProps {
  theme: AppTheme;
  type: 'no_tasks' | 'no_search' | 'no_filter';
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ theme, type, onAction }) => {
  let title = 'No tasks yet';
  let subtitle = 'Create your first task to start organizing your day efficiently!';
  let icon = 'checkbox-outline';
  let buttonLabel = 'Create Task';

  if (type === 'no_search') {
    title = 'No matches found';
    subtitle = 'Try searching with different keywords or check spelling.';
    icon = 'search-outline';
    buttonLabel = 'Clear Search';
  } else if (type === 'no_filter') {
    title = 'No tasks here';
    subtitle = 'No tasks match the active category or status filter.';
    icon = 'filter-outline';
    buttonLabel = 'Reset Filters';
  }

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: theme.surfaceSecondary,
            borderColor: theme.surfaceBorder,
          },
        ]}
      >
        <Ionicons name={icon as any} size={40} color={theme.primaryLight} />
      </View>
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: theme.textMuted }]}>{subtitle}</Text>
      {onAction && (
        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.primary }]}
          onPress={onAction}
          activeOpacity={0.8}
        >
          <Ionicons
            name={type === 'no_tasks' ? 'add' : 'refresh'}
            size={16}
            color="#FFFFFF"
          />
          <Text style={styles.buttonText}>{buttonLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    paddingHorizontal: 24,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 20,
    maxWidth: 280,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
