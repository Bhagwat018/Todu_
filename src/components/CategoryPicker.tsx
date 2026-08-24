import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme, CATEGORIES } from '../theme/colors';
import { CategoryId } from '../types/todo';
import { triggerHaptic } from '../utils/helpers';

interface CategoryPickerProps {
  theme: AppTheme;
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (categoryId: CategoryId | 'all') => void;
  categoryCounts: Record<CategoryId | 'all', number>;
}

export const CategoryPicker: React.FC<CategoryPickerProps> = ({
  theme,
  selectedCategory,
  onSelectCategory,
  categoryCounts,
}) => {
  const categoryKeys = Object.keys(CATEGORIES) as CategoryId[];

  const handlePress = (id: CategoryId | 'all') => {
    triggerHaptic('light');
    onSelectCategory(id);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* "All" chip */}
        <TouchableOpacity
          style={[
            styles.chip,
            {
              backgroundColor:
                selectedCategory === 'all'
                  ? theme.primary
                  : theme.surfaceSecondary,
              borderColor:
                selectedCategory === 'all'
                  ? theme.primaryLight
                  : theme.surfaceBorder,
            },
          ]}
          onPress={() => handlePress('all')}
          activeOpacity={0.7}
        >
          <Ionicons
            name="grid-outline"
            size={14}
            color={selectedCategory === 'all' ? '#FFFFFF' : theme.textSecondary}
          />
          <Text
            style={[
              styles.chipText,
              {
                color:
                  selectedCategory === 'all' ? '#FFFFFF' : theme.text,
                fontWeight: selectedCategory === 'all' ? '700' : '500',
              },
            ]}
          >
            All
          </Text>
          <View
            style={[
              styles.badge,
              {
                backgroundColor:
                  selectedCategory === 'all'
                    ? 'rgba(255,255,255,0.25)'
                    : theme.surfaceBorder,
              },
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                {
                  color:
                    selectedCategory === 'all'
                      ? '#FFFFFF'
                      : theme.textSecondary,
                },
              ]}
            >
              {categoryCounts.all || 0}
            </Text>
          </View>
        </TouchableOpacity>

        {/* Category chips */}
        {categoryKeys.map((catId) => {
          const cat = CATEGORIES[catId];
          const isSelected = selectedCategory === catId;
          const count = categoryCounts[catId] || 0;

          return (
            <TouchableOpacity
              key={catId}
              style={[
                styles.chip,
                {
                  backgroundColor: isSelected
                    ? cat.color
                    : theme.surfaceSecondary,
                  borderColor: isSelected
                    ? cat.color
                    : theme.surfaceBorder,
                },
              ]}
              onPress={() => handlePress(catId)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={(cat.icon + (isSelected ? '' : '-outline')) as any}
                size={14}
                color={isSelected ? '#FFFFFF' : cat.color}
              />
              <Text
                style={[
                  styles.chipText,
                  {
                    color: isSelected ? '#FFFFFF' : theme.text,
                    fontWeight: isSelected ? '700' : '500',
                  },
                ]}
              >
                {cat.name}
              </Text>
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor: isSelected
                      ? 'rgba(255,255,255,0.25)'
                      : theme.surfaceBorder,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.badgeText,
                    {
                      color: isSelected ? '#FFFFFF' : theme.textSecondary,
                    },
                  ]}
                >
                  {count}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  scrollContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    gap: 6,
  },
  chipText: {
    fontSize: 13,
  },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    minWidth: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
