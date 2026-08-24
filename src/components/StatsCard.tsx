import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { AppTheme } from '../theme/colors';

interface StatsCardProps {
  theme: AppTheme;
  total: number;
  completed: number;
  highPriority: number;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  theme,
  total,
  completed,
  highPriority,
}) => {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  const pending = total - completed;

  let motivation = 'Ready to conquer today? ⚡';
  if (total === 0) {
    motivation = 'Add your first task to get started! ✍️';
  } else if (percentage === 100) {
    motivation = 'All tasks crushed! Amazing job! 🎉';
  } else if (percentage >= 75) {
    motivation = 'Almost there! Finish strong! 🔥';
  } else if (percentage >= 50) {
    motivation = 'Halfway done! Keep the momentum! 🚀';
  } else if (percentage > 0) {
    motivation = 'Great start! Keep moving forward! 💫';
  }

  return (
    <View style={styles.outerContainer}>
      <LinearGradient
        colors={theme.primaryGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientCard}
      >
        <View style={styles.topRow}>
          <View style={styles.titleColumn}>
            <Text style={styles.cardHeader}>Daily Productivity</Text>
            <Text style={styles.motivationText}>{motivation}</Text>
          </View>
          <View style={styles.percentBadge}>
            <Text style={styles.percentText}>{percentage}%</Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${percentage}%` },
            ]}
          />
        </View>

        {/* Metrics Grid */}
        <View style={styles.metricsRow}>
          <View style={styles.metricItem}>
            <View style={styles.metricIconWrap}>
              <Ionicons name="list" size={14} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.metricValue}>{total}</Text>
              <Text style={styles.metricLabel}>Total</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.metricItem}>
            <View style={[styles.metricIconWrap, { backgroundColor: 'rgba(16, 185, 129, 0.4)' }]}>
              <Ionicons name="checkmark-done" size={14} color="#6EE7B7" />
            </View>
            <View>
              <Text style={styles.metricValue}>{completed}</Text>
              <Text style={styles.metricLabel}>Done</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.metricItem}>
            <View style={[styles.metricIconWrap, { backgroundColor: 'rgba(245, 158, 11, 0.4)' }]}>
              <Ionicons name="time" size={14} color="#FDE68A" />
            </View>
            <View>
              <Text style={styles.metricValue}>{pending}</Text>
              <Text style={styles.metricLabel}>Pending</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.metricItem}>
            <View style={[styles.metricIconWrap, { backgroundColor: 'rgba(239, 68, 68, 0.4)' }]}>
              <Ionicons name="flame" size={14} color="#FCA5A5" />
            </View>
            <View>
              <Text style={styles.metricValue}>{highPriority}</Text>
              <Text style={styles.metricLabel}>High Pri</Text>
            </View>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  gradientCard: {
    borderRadius: 22,
    padding: 18,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  titleColumn: {
    flex: 1,
    paddingRight: 10,
  },
  cardHeader: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.3,
  },
  motivationText: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.85)',
    fontWeight: '500',
    marginTop: 2,
  },
  percentBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  percentText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  progressTrack: {
    height: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 16,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metricIconWrap: {
    width: 26,
    height: 26,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricValue: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 16,
  },
  metricLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.75)',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  divider: {
    width: 1,
    height: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
});
