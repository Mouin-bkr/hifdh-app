import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MOCK_STATS, BarChartEntry, StreakEntry } from '../data/mockData';

const { width } = Dimensions.get('window');

interface StatsScreenProps {
  navigation: any;
}

export default function StatsScreen({ navigation }: StatsScreenProps) {
  const [dateRange, setDateRange] = useState<'week' | 'month' | 'all'>('week');

  const weekData: BarChartEntry[]  = MOCK_STATS.weeklyBarData;
  const streakDays: StreakEntry[]  = MOCK_STATS.streakCalendar;
  const proficiencyData            = MOCK_STATS.proficiencyBreakdown;

  const renderBarChart = () => {
    const maxValue = Math.max(...weekData.map(d => d.value));
    const chartHeight = 150;

    return (
      <View style={styles.barChartContainer}>
        <View style={styles.barChart}>
          {weekData.map((data, index) => {
            const barHeight = (data.value / maxValue) * chartHeight;
            return (
              <View key={index} style={styles.barWrapper}>
                <View style={styles.barColumn}>
                  <Text style={styles.barValue}>{data.value}</Text>
                  <View style={styles.barContainer}>
                    <View 
                      style={[
                        styles.bar,
                        { height: barHeight }
                      ]} 
                    />
                  </View>
                </View>
                <Text style={styles.barLabel}>{data.day}</Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  const renderStreakCalendar = () => {
    return (
      <View style={styles.streakCalendar}>
        {streakDays.map((day, index) => (
          <View key={index} style={styles.streakDayContainer}>
            <View style={[
              styles.streakDot,
              day.completed && styles.streakDotCompleted
            ]}>
              {day.completed && <Text style={styles.streakCheckmark}>✓</Text>}
            </View>
            <Text style={styles.streakDayLabel}>{day.day}</Text>
          </View>
        ))}
      </View>
    );
  };

  const renderProficiencyBar = () => {
    return (
      <View style={styles.proficiencyBarContainer}>
        <View style={styles.proficiencyBar}>
          <View 
            style={[
              styles.proficiencySegment,
              styles.proficiencyStrong,
              { width: `${proficiencyData.strong}%` }
            ]} 
          />
          <View 
            style={[
              styles.proficiencySegment,
              styles.proficiencyMedium,
              { width: `${proficiencyData.medium}%` }
            ]} 
          />
          <View 
            style={[
              styles.proficiencySegment,
              styles.proficiencyWeak,
              { width: `${proficiencyData.weak}%` }
            ]} 
          />
        </View>

        <View style={styles.proficiencyLegend}>
          <View style={styles.proficiencyLegendItem}>
            <View style={[styles.proficiencyLegendDot, { backgroundColor: '#10b981' }]} />
            <Text style={styles.proficiencyLegendText}>Strong ({proficiencyData.strong}%)</Text>
          </View>
          <View style={styles.proficiencyLegendItem}>
            <View style={[styles.proficiencyLegendDot, { backgroundColor: '#f59e0b' }]} />
            <Text style={styles.proficiencyLegendText}>Medium ({proficiencyData.medium}%)</Text>
          </View>
          <View style={styles.proficiencyLegendItem}>
            <View style={[styles.proficiencyLegendDot, { backgroundColor: '#ef4444' }]} />
            <Text style={styles.proficiencyLegendText}>Weak ({proficiencyData.weak}%)</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Statistics</Text>
          <Text style={styles.headerSubtitle}>Track your revision progress</Text>
        </View>
      </View>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Overall Progress Card */}
        <View style={styles.overallCard}>
          <View style={styles.overallHeader}>
            <Text style={styles.overallIcon}>🎯</Text>
            <Text style={styles.overallTitle}>Overall Progress</Text>
          </View>

          <View style={styles.overallProgressContent}>
            <View>
              <View style={styles.overallValueContainer}>
                <Text style={styles.overallValue}>{MOCK_STATS.hibzCompleted}/{MOCK_STATS.hibzTotal}</Text>
                <Text style={styles.overallUnit}>Hizb</Text>
              </View>
              <Text style={styles.overallSubtext}>50% of your revision plan complete</Text>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.overallProgressBarContainer}>
            <View style={styles.overallProgressBar}>
              <View style={styles.overallProgressBarFill} />
            </View>
          </View>
        </View>

        {/* Date Range Selector */}
        <View style={styles.dateRangeSelector}>
          <TouchableOpacity
            style={[
              styles.dateRangeButton,
              dateRange === 'week' && styles.dateRangeButtonActive
            ]}
            onPress={() => setDateRange('week')}
          >
            <Text style={[
              styles.dateRangeButtonText,
              dateRange === 'week' && styles.dateRangeButtonTextActive
            ]}>
              Week
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.dateRangeButton,
              dateRange === 'month' && styles.dateRangeButtonActive
            ]}
            onPress={() => setDateRange('month')}
          >
            <Text style={[
              styles.dateRangeButtonText,
              dateRange === 'month' && styles.dateRangeButtonTextActive
            ]}>
              Month
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.dateRangeButton,
              dateRange === 'all' && styles.dateRangeButtonActive
            ]}
            onPress={() => setDateRange('all')}
          >
            <Text style={[
              styles.dateRangeButtonText,
              dateRange === 'all' && styles.dateRangeButtonTextActive
            ]}>
              All Time
            </Text>
          </TouchableOpacity>
        </View>

        {/* Weekly Progress Chart */}
        <View style={styles.chartCard}>
          <View style={styles.chartCardHeader}>
            <Text style={styles.chartCardTitle}>Weekly Progress</Text>
            <Text style={styles.chartCardSubtitle}>Hizb completed per day</Text>
          </View>
          {renderBarChart()}
        </View>

        {/* Streak Card */}
        <View style={styles.streakCard}>
          <View style={styles.streakCardHeader}>
            <Text style={styles.streakCardIcon}>🔥</Text>
            <View style={styles.streakCardTitleContainer}>
              <Text style={styles.streakCardTitle}>Current Streak</Text>
              <Text style={styles.streakDaysText}>{MOCK_STATS.streakDays} days</Text>
            </View>
          </View>
          {renderStreakCalendar()}
        </View>

        {/* Metric Cards */}
        <View style={styles.metricCardsContainer}>
          <View style={styles.metricCard}>
            <Text style={styles.metricIcon}>📖</Text>
            <Text style={styles.metricValue}>{MOCK_STATS.surahsCompleted}</Text>
            <Text style={styles.metricLabel}>Surahs Completed</Text>
          </View>

          <View style={styles.metricCard}>
            <Text style={styles.metricIcon}>⏱️</Text>
            <Text style={styles.metricValue}>{MOCK_STATS.totalHoursLogged}h</Text>
            <Text style={styles.metricLabel}>Total Time</Text>
          </View>
        </View>

        {/* Proficiency Breakdown */}
        <View style={styles.proficiencyCard}>
          <Text style={styles.proficiencyCardTitle}>Proficiency Breakdown</Text>
          <Text style={styles.proficiencyCardSubtitle}>Overall memorization strength</Text>
          {renderProficiencyBar()}
        </View>

        {/* Recent Activity */}
        <View style={styles.activityCard}>
          <Text style={styles.activityCardTitle}>Recent Activity</Text>
          
          <View style={styles.activityItem}>
            <View style={styles.activityDot} />
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>Completed Al-Baqarah (1-5)</Text>
              <Text style={styles.activityTime}>2 hours ago</Text>
            </View>
            <View style={[styles.activityBadge, { backgroundColor: '#ecfdf5' }]}>
              <Text style={[styles.activityBadgeText, { color: '#10b981' }]}>Strong</Text>
            </View>
          </View>

          <View style={styles.activityItem}>
            <View style={styles.activityDot} />
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>Completed Al-Baqarah (6-10)</Text>
              <Text style={styles.activityTime}>5 hours ago</Text>
            </View>
            <View style={[styles.activityBadge, { backgroundColor: '#fffbeb' }]}>
              <Text style={[styles.activityBadgeText, { color: '#f59e0b' }]}>Medium</Text>
            </View>
          </View>

          <View style={styles.activityItem}>
            <View style={styles.activityDot} />
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>Completed Al-Fatihah (1-7)</Text>
              <Text style={styles.activityTime}>Yesterday</Text>
            </View>
            <View style={[styles.activityBadge, { backgroundColor: '#ecfdf5' }]}>
              <Text style={[styles.activityBadgeText, { color: '#10b981' }]}>Strong</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf5ff',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 64,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: '700',
    color: '#171717',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#525252',
    marginTop: 4,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  overallCard: {
    backgroundColor: '#10b981',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 6,
    marginBottom: 24,
  },
  overallHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  overallIcon: {
    fontSize: 20,
  },
  overallTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
  },
  overallProgressContent: {
    marginBottom: 16,
  },
  overallValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    marginBottom: 8,
  },
  overallValue: {
    fontSize: 36,
    fontWeight: '700',
    color: '#ffffff',
  },
  overallUnit: {
    fontSize: 20,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  overallSubtext: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  overallProgressBarContainer: {
    marginTop: 8,
  },
  overallProgressBar: {
    height: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 100,
    overflow: 'hidden',
  },
  overallProgressBarFill: {
    height: '100%',
    width: '50%',
    backgroundColor: '#ffffff',
    borderRadius: 100,
  },
  dateRangeSelector: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 4,
    marginBottom: 16,
    gap: 4,
  },
  dateRangeButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  dateRangeButtonActive: {
    backgroundColor: '#10b981',
  },
  dateRangeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9ca3af',
  },
  dateRangeButtonTextActive: {
    color: '#ffffff',
  },
  chartCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#f5f5f5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 16,
  },
  chartCardHeader: {
    marginBottom: 20,
  },
  chartCardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#171717',
    marginBottom: 4,
  },
  chartCardSubtitle: {
    fontSize: 12,
    color: '#9ca3af',
  },
  barChartContainer: {
    paddingVertical: 8,
  },
  barChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 180,
  },
  barWrapper: {
    flex: 1,
    alignItems: 'center',
  },
  barColumn: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: '100%',
  },
  barValue: {
    fontSize: 11,
    fontWeight: '600',
    color: '#525252',
    marginBottom: 4,
  },
  barContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    width: '70%',
  },
  bar: {
    backgroundColor: '#10b981',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    minHeight: 20,
  },
  barLabel: {
    fontSize: 11,
    color: '#9ca3af',
    marginTop: 8,
    fontWeight: '500',
  },
  streakCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#f5f5f5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 16,
  },
  streakCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  streakCardIcon: {
    fontSize: 28,
  },
  streakCardTitleContainer: {
    flex: 1,
  },
  streakCardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#171717',
  },
  streakDaysText: {
    fontSize: 14,
    color: '#10b981',
    fontWeight: '700',
    marginTop: 2,
  },
  streakCalendar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  streakDayContainer: {
    alignItems: 'center',
    gap: 8,
  },
  streakDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  streakDotCompleted: {
    backgroundColor: '#10b981',
  },
  streakCheckmark: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  streakDayLabel: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '600',
  },
  metricCardsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f5f5f5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  metricIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  metricValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#10b981',
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'center',
    fontWeight: '500',
  },
  proficiencyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#f5f5f5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 16,
  },
  proficiencyCardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#171717',
    marginBottom: 4,
  },
  proficiencyCardSubtitle: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 20,
  },
  proficiencyBarContainer: {
    gap: 16,
  },
  proficiencyBar: {
    height: 24,
    borderRadius: 12,
    overflow: 'hidden',
    flexDirection: 'row',
  },
  proficiencySegment: {
    height: '100%',
  },
  proficiencyStrong: {
    backgroundColor: '#10b981',
  },
  proficiencyMedium: {
    backgroundColor: '#f59e0b',
  },
  proficiencyWeak: {
    backgroundColor: '#ef4444',
  },
  proficiencyLegend: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  proficiencyLegendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  proficiencyLegendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  proficiencyLegendText: {
    fontSize: 11,
    color: '#6b7280',
    fontWeight: '500',
  },
  activityCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#f5f5f5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 16,
  },
  activityCardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#171717',
    marginBottom: 16,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10b981',
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    fontSize: 14,
    color: '#171717',
    fontWeight: '500',
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 11,
    color: '#9ca3af',
  },
  activityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  activityBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});
