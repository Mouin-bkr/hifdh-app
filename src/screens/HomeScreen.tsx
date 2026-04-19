import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useHifzData } from '../hooks/useHifzData';
import { HifzRepository } from '../services/HifzRepository';
import { Grade, HifzChunk } from '../lib/types';
import { getDivisionLabel } from '../lib/quranDivisions';

interface HomeScreenProps {
  navigation: any;
}

interface TaskCardProps {
  task: HifzChunk;
  onRate: (grade: Grade) => void;
}

function TaskCard({ task, onRate }: TaskCardProps) {
  const isCompleted = !!task.lastReviewedAt;
  const daysUntilNext = Math.ceil(
    (task.nextReviewDate.getTime() - new Date().getTime()) / 86400000
  );

  const label = getDivisionLabel(task.divisionType, task.divisionNumber);

  return (
    <View style={[styles.taskCard, isCompleted && styles.taskCardCompleted]}>
      <View style={styles.taskCardHeader}>
        <View style={styles.taskCardLeft}>
          <View style={[styles.taskCheckbox, isCompleted && styles.taskCheckboxDone]}>
            <Text style={[styles.taskCheckmark, isCompleted && styles.taskCheckmarkDone]}>
              {isCompleted ? '✓' : '•'}
            </Text>
          </View>
          <Text style={[styles.taskSurahName, isCompleted && styles.taskSurahNameDone]}>
            {label}
          </Text>
        </View>

        {isCompleted ? (
          <View style={styles.completedBadge}>
            <Text style={styles.completedBadgeText}>✓ Done</Text>
          </View>
        ) : (
          <View style={styles.pendingBadge}>
            <Text style={styles.pendingBadgeText}>Review now</Text>
          </View>
        )}
      </View>

      <View style={styles.taskExpandedContent}>
        <View style={styles.taskDivider} />

        {isCompleted ? (
          <Text style={styles.nextReviewText}>
            Next review: {daysUntilNext > 0 ? `in ${daysUntilNext} day${daysUntilNext > 1 ? 's' : ''}` : 'Today'}
          </Text>
        ) : (
          <>
            <Text style={styles.taskExpandedLabel}>Proficiency</Text>
            <Text style={styles.taskExpandedValue}>{task.proficiency}</Text>

            <Text style={styles.taskExpandedLabel}>Rate your review</Text>
            <View style={styles.ratingButtons}>
              <TouchableOpacity
                style={[styles.ratingButton, styles.ratingButtonWeak]}
                onPress={() => onRate(1)}
              >
                <Text style={styles.ratingButtonText}>Forgot</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.ratingButton, styles.ratingButtonMedium]}
                onPress={() => onRate(3)}
              >
                <Text style={styles.ratingButtonText}>Pass</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.ratingButton, styles.ratingButtonStrong]}
                onPress={() => onRate(5)}
              >
                <Text style={styles.ratingButtonText}>Perfect</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </View>
  );
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const { allChunks, submitReview } = useHifzData();

  const [planDays, setPlanDays] = useState(7);
  const [selectedDay, setSelectedDay] = useState(1);
  const [dayChunks, setDayChunks] = useState<HifzChunk[]>([]);

  // Load plan_days from AsyncStorage
  useEffect(() => {
    (async () => {
      const stored = await AsyncStorage.getItem('plan_days');
      if (stored) setPlanDays(parseInt(stored, 10) || 7);
    })();
  }, []);

  // Fetch chunks for the selected day using the fixed original_scheduled_day
  useEffect(() => {
    const chunks = HifzRepository.getChunksForOriginalDay(selectedDay);
    setDayChunks(chunks);
  }, [selectedDay, allChunks]);

  const handleRate = (chunk: HifzChunk, grade: Grade) => {
    submitReview(chunk, grade);
    // Refresh after rating – chunks stay on same day, only SM-2 fields update
    setTimeout(() => {
      setDayChunks(HifzRepository.getChunksForOriginalDay(selectedDay));
    }, 100);
  };

  const today = new Date();
  const dateString = today.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.dateText}>{dateString}</Text>
          <Text style={styles.daysLeftText}>{planDays} day plan</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Text style={styles.notificationIcon}>🔔</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Calendar Day Picker */}
        <View style={styles.calendarSection}>
          <Text style={styles.sectionTitle}>Daily Tasks</Text>
          <Text style={styles.sectionSubtitle}>Tap a day to see its tasks</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.calendarRow}
            contentContainerStyle={styles.calendarContent}
          >
            {Array.from({ length: planDays }, (_, i) => i + 1).map((day) => {
              const isActive = day === selectedDay;
              return (
                <TouchableOpacity
                  key={day}
                  style={[styles.calendarDot, isActive && styles.calendarDotActive]}
                  onPress={() => setSelectedDay(day)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.calendarDayLabel, isActive && styles.calendarDayLabelActive]}>
                    Day
                  </Text>
                  <Text style={[styles.calendarDayNumber, isActive && styles.calendarDayNumberActive]}>
                    {day}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Tasks for Selected Day */}
        <View style={styles.tasksSection}>
          <Text style={styles.dayHeading}>Day {selectedDay}</Text>
          <Text style={styles.taskCount}>
            {dayChunks.length === 0
              ? 'No tasks scheduled'
              : `${dayChunks.length} task${dayChunks.length > 1 ? 's' : ''}`}
          </Text>

          {dayChunks.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>✅</Text>
              <Text style={styles.emptyTitle}>Nothing here!</Text>
              <Text style={styles.emptySubtitle}>No reviews scheduled for Day {selectedDay}.</Text>
            </View>
          ) : (
            dayChunks.map((chunk) => (
              <TaskCard
                key={chunk.id}
                task={chunk}
                onRate={(grade) => handleRate(chunk, grade)}
              />
            ))
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={styles.quickActionButton}>
              <Text style={styles.quickActionIcon}>📊</Text>
              <Text style={styles.quickActionText}>View Stats</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionButton}>
              <Text style={styles.quickActionIcon}>📚</Text>
              <Text style={styles.quickActionText}>Library</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionButton}>
              <Text style={styles.quickActionIcon}>⚙️</Text>
              <Text style={styles.quickActionText}>Settings</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0fdf4',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  dateText: {
    fontSize: 14,
    color: '#525252',
    fontWeight: '400',
  },
  daysLeftText: {
    fontSize: 12,
    color: '#10b981',
    fontWeight: '700',
    marginTop: 2,
  },
  notificationButton: {
    width: 40,
    height: 40,
    backgroundColor: '#d0fae5',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationIcon: {
    fontSize: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },

  /* ── Calendar Section ── */
  calendarSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#171717',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#737373',
    marginBottom: 12,
  },
  calendarRow: {
    height: 70,
  },
  calendarContent: {
    alignItems: 'center',
    gap: 10,
    paddingRight: 12,
  },
  calendarDot: {
    width: 48,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  calendarDotActive: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  calendarDayLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#9ca3af',
    marginBottom: 2,
  },
  calendarDayLabelActive: {
    color: 'rgba(255,255,255,0.8)',
  },
  calendarDayNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#525252',
  },
  calendarDayNumberActive: {
    color: '#ffffff',
  },

  /* ── Tasks Section ── */
  tasksSection: {
    marginBottom: 24,
  },
  dayHeading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#171717',
    marginBottom: 2,
  },
  taskCount: {
    fontSize: 13,
    color: '#737373',
    marginBottom: 16,
  },

  /* ── Empty State ── */
  emptyState: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f5f5f5',
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#171717',
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#737373',
    textAlign: 'center',
  },

  /* ── Task Card ── */
  taskCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f5f5f5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  taskCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  taskCheckbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#d1d5db',
    justifyContent: 'center',
    alignItems: 'center',
  },
  taskCheckmark: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  taskCheckboxDone: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  taskCheckmarkDone: {
    color: '#ffffff',
    fontSize: 12,
  },
  taskCardCompleted: {
    backgroundColor: '#f9fafb',
    borderColor: '#e5e7eb',
  },
  taskSurahName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#171717',
  },
  taskSurahNameDone: {
    color: '#9ca3af',
  },
  taskAyahBadge: {
    fontSize: 12,
    color: '#737373',
    marginTop: 2,
  },
  completedBadge: {
    backgroundColor: '#ecfdf5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  completedBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#10b981',
  },
  pendingBadge: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  pendingBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#171717',
  },
  nextReviewText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
    paddingVertical: 4,
  },
  taskExpandedContent: {
    marginTop: 16,
  },
  taskDivider: {
    height: 1,
    backgroundColor: '#f3f4f6',
    marginBottom: 16,
  },
  taskExpandedLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  taskExpandedValue: {
    fontSize: 15,
    color: '#171717',
    marginBottom: 16,
    fontWeight: '500',
  },
  ratingButtons: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  ratingButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
  },
  ratingButtonStrong: {
    borderColor: '#10b981',
    backgroundColor: '#ecfdf5',
  },
  ratingButtonMedium: {
    borderColor: '#f59e0b',
    backgroundColor: '#fffbeb',
  },
  ratingButtonWeak: {
    borderColor: '#ef4444',
    backgroundColor: '#fef2f2',
  },
  ratingButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
  },

  /* ── Quick Actions ── */
  quickActions: {
    marginBottom: 100,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  quickActionButton: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f5f5f5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  quickActionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#525252',
  },
});
