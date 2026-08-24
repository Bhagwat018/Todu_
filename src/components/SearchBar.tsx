import React from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '../theme/colors';

interface SearchBarProps {
  theme: AppTheme;
  query: string;
  onChangeQuery: (text: string) => void;
  resultCount: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  theme,
  query,
  onChangeQuery,
  resultCount,
}) => {
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: theme.surfaceSecondary,
            borderColor: theme.surfaceBorder,
          },
        ]}
      >
        <Ionicons name="search" size={18} color={theme.textMuted} style={styles.searchIcon} />
        <TextInput
          value={query}
          onChangeText={onChangeQuery}
          placeholder="Search your tasks, notes..."
          placeholderTextColor={theme.textMuted}
          style={[styles.input, { color: theme.text }]}
          autoCorrect={false}
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity
            onPress={() => onChangeQuery('')}
            style={styles.clearButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="close-circle" size={18} color={theme.textMuted} />
          </TouchableOpacity>
        )}
      </View>
      {query.length > 0 && (
        <View style={styles.resultBadge}>
          <Text style={[styles.resultText, { color: theme.primaryLight }]}>
            {resultCount} {resultCount === 1 ? 'task found' : 'tasks found'}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 44,
  },
  searchIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    paddingVertical: 0,
  },
  clearButton: {
    padding: 2,
  },
  resultBadge: {
    marginTop: 6,
    paddingHorizontal: 4,
  },
  resultText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
