import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, FlatList, TouchableOpacity } from "react-native";
import { useHifzData } from '../../../src/hooks/useHifzData';
import { getDivisionLabel } from '../../../src/lib/quranDivisions';

export default function Home() {
  const { dueItems, loading, submitReview } = useHifzData();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#10b981" />
        <Text style={styles.loadingText}>Loading Database...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📖 Today's Focus</Text>
        <Text style={styles.subtitle}>
          {dueItems.length} {dueItems.length === 1 ? 'verse' : 'verses'} due for review
        </Text>
      </View>

      {dueItems.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🎉</Text>
          <Text style={styles.emptyText}>All caught up!</Text>
          <Text style={styles.emptySubtext}>No reviews due today.</Text>
        </View>
      ) : (
        <FlatList
          data={dueItems}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.surahName}>
                  {getDivisionLabel(item.divisionType, item.divisionNumber)}
                </Text>
                <Text style={styles.proficiencyBadge}>{item.proficiency}</Text>
              </View>
              
              <View style={styles.gradeButtons}>
                <TouchableOpacity
                  style={[styles.gradeButton, styles.gradeFail]}
                  onPress={() => submitReview(item, 1)}
                >
                  <Text style={styles.gradeButtonText}>Forgot</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.gradeButton, styles.gradePass]}
                  onPress={() => submitReview(item, 3)}
                >
                  <Text style={styles.gradeButtonText}>Pass</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.gradeButton, styles.gradeGood]}
                  onPress={() => submitReview(item, 4)}
                >
                  <Text style={styles.gradeButtonText}>Good</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[styles.gradeButton, styles.gradePerfect]}
                  onPress={() => submitReview(item, 5)}
                >
                  <Text style={styles.gradeButtonText}>Perfect</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6b7280',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
  },
  listContainer: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  surahName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  proficiencyBadge: {
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: '#dbeafe',
    color: '#1e40af',
  },
  verses: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 16,
  },
  gradeButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  gradeButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  gradeFail: {
    backgroundColor: '#fee2e2',
  },
  gradePass: {
    backgroundColor: '#fef3c7',
  },
  gradeGood: {
    backgroundColor: '#dbeafe',
  },
  gradePerfect: {
    backgroundColor: '#d1fae5',
  },
  gradeButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#111827',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#6b7280',
  },
});
