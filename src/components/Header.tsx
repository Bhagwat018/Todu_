import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '../theme/colors';
import { getGreeting, getFormattedToday, triggerHaptic } from '../utils/helpers';

interface HeaderProps {
  theme: AppTheme;
  onToggleTheme: () => void;
  isSearchVisible: boolean;
  onToggleSearch: () => void;
  onOpenAddModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onToggleTheme,
  isSearchVisible,
  onToggleSearch,
  onOpenAddModal,
}) => {
  const { greeting, icon } = getGreeting();
  const dateStr = getFormattedToday();

  const handleThemePress = () => {
    triggerHaptic('light');
    onToggleTheme();
  };

  const handleSearchPress = () => {
    triggerHaptic('light');
    onToggleSearch();
  };

  const handleAddPress = () => {
    triggerHaptic('medium');
    onOpenAddModal();
  };

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.greetingBox}>
          <View style={styles.dateBadge}>
            <Ionicons name={icon as any} size={14} color={theme.primaryLight} />
            <Text style={[styles.dateText, { color: theme.textSecondary }]}>
              {dateStr} • {greeting}
            </Text>
          </View>
          <View style={styles.brandRow}>
            <Text style={[styles.brandTitle, { color: theme.text }]}>Todu</Text>
            <View style={[styles.brandDot, { backgroundColor: theme.primary }]} />
            <Text style={[styles.brandSub, { color: theme.primaryLight }]}>Pro</Text>
          </View>
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={[
              styles.iconButton,
              {
                backgroundColor: isSearchVisible ? theme.primary : theme.surfaceSecondary,
                borderColor: theme.surfaceBorder,
              },
            ]}
            onPress={handleSearchPress}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isSearchVisible ? 'close' : 'search'}
              size={18}
              color={isSearchVisible ? '#FFF' : theme.text}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.iconButton,
              { backgroundColor: theme.surfaceSecondary, borderColor: theme.surfaceBorder },
            ]}
            onPress={handleThemePress}
            activeOpacity={0.7}
          >
            <Ionicons
              name={theme.mode === 'dark' ? 'sunny' : 'moon'}
              size={18}
              color={theme.mode === 'dark' ? '#FBBF24' : '#6366F1'}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: theme.primary }]}
            onPress={handleAddPress}
            activeOpacity={0.8}
          >
            <Ionicons name="add" size={22} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 10 : 20,
    paddingBottom: 14,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  greetingBox: {
    flex: 1,
  },
  dateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 5,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  brandDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginHorizontal: 3,
    marginBottom: 4,
  },
  brandSub: {
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 4,
  },
});
