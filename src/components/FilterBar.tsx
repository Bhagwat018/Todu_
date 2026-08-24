import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '../theme/colors';
import { FilterStatus, SortBy } from '../types/todo';
import { triggerHaptic } from '../utils/helpers';

interface FilterBarProps {
  theme: AppTheme;
  activeFilter: FilterStatus;
  onSelectFilter: (filter: FilterStatus) => void;
  sortBy: SortBy;
  onToggleSort: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  theme,
  activeFilter,
  onSelectFilter,
  sortBy,
  onToggleSort,
}) => {
  const filters: { id: FilterStatus; label: string; icon: string }[] = [
    { id: 'all', label: 'All', icon: 'layers-outline' },
    { id: 'active', label: 'Active', icon: 'ellipse-outline' },
    { id: 'completed', label: 'Done', icon: 'checkmark-circle-outline' },
    { id: 'high_priority', label: 'High Pri', icon: 'flame-outline' },
  ];

  const handleFilterPress = (filter: FilterStatus) => {
    triggerHaptic('light');
    onSelectFilter(filter);
  };

  const handleSortPress = () => {
    triggerHaptic('light');
    onToggleSort();
  };

  const getSortLabel = () => {
    switch (sortBy) {
      case 'newest':
        return 'Newest';
      case 'oldest':
        return 'Oldest';
      case 'priority':
        return 'Priority';
      case 'due_date':
        return 'Due Date';
    }
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.segmentedControl,
          {
            backgroundColor: theme.surfaceSecondary,
            borderColor: theme.surfaceBorder,
          },
        ]}
      >
        {filters.map((f) => {
          const isActive = activeFilter === f.id;
          return (
            <TouchableOpacity
              key={f.id}
              style={[
                styles.segmentItem,
                isActive && [
                  styles.activeSegment,
                  { backgroundColor: theme.primary, borderColor: theme.primaryLight },
                ],
              ]}
              onPress={() => handleFilterPress(f.id)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={f.icon as any}
                size={13}
                color={isActive ? '#FFFFFF' : theme.textSecondary}
              />
              <Text
                style={[
                  styles.segmentText,
                  {
                    color: isActive ? '#FFFFFF' : theme.textSecondary,
                    fontWeight: isActive ? '700' : '500',
                  },
                ]}
              >
                {f.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity
        style={[
          styles.sortButton,
          {
            backgroundColor: theme.surfaceSecondary,
            borderColor: theme.surfaceBorder,
          },
        ]}
        onPress={handleSortPress}
        activeOpacity={0.7}
      >
        <Ionicons name="swap-vertical" size={14} color={theme.primaryLight} />
        <Text style={[styles.sortText, { color: theme.textSecondary }]}>
          {getSortLabel()}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 8,
  },
  segmentedControl: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    padding: 3,
  },
  segmentItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    borderRadius: 9,
    gap: 4,
  },
  activeSegment: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  segmentText: {
    fontSize: 11.5,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    gap: 4,
  },
  sortText: {
    fontSize: 11.5,
    fontWeight: '600',
  },
});
