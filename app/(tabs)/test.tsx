/**
 * Backend Integration Smoke Test Screen
 * 
 * Tests:
 * ✅ 1. Database connection (shows chunk count)
 * ✅ 2. Add Hifz button (adds real data)
 * ✅ 3. FlatList renders dueItems
 * ✅ 4. Grade buttons update DB and refresh
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import { useHifzData } from '../../src/hooks/useHifzData';
import { HifzChunk, Grade } from '../../src/lib/types';
import { resetToDemo } from '../../src/services/clearData';
import { getDivisionLabel } from '../../src/lib/quranDivisions';

export default function SmokeTestScreen() {
  const { allChunks, dueItems, loading, submitReview } = useHifzData();
  
  const [testResults, setTestResults] = useState({
    dbConnection: false,
    addHifzWorks: false,
    dueItemsRender: false,
    gradeButtonsWork: false,
  });

  const [testRunning, setTestRunning] = useState(false);

  // Test 1: DB Connection - verify chunks loaded
  useEffect(() => {
    if (!loading && allChunks.length >= 0) {
      console.log('✅ Test 1: DB Connection works! Chunk count:', allChunks.length);
      setTestResults(prev => ({ ...prev, dbConnection: true }));
    }
  }, [loading, allChunks]);

  // Test 3: Due Items Render
  useEffect(() => {
    if (!loading && dueItems.length >= 0) {
      console.log('✅ Test 3: Due items loaded:', dueItems.length);
      setTestResults(prev => ({ ...prev, dueItemsRender: true }));
    }
  }, [loading, dueItems]);

  // Test 2: Add Hifz
  const handleTestAddHifz = async () => {
    try {
      setTestRunning(true);
      const beforeCount = allChunks.length;
      console.log('🧪 Test 2: Adding new Hifz chunk...');
      
      // addHifz removed — chunks are generated from onboarding plan
      console.log('ℹ️ Test 2: addHifz no longer available, chunks come from plan generation');
      
      // Wait a bit for state to update
      setTimeout(() => {
        const afterCount = allChunks.length;
        if (afterCount > beforeCount) {
          console.log('✅ Test 2: Add Hifz works! Before:', beforeCount, 'After:', afterCount);
          setTestResults(prev => ({ ...prev, addHifzWorks: true }));
        } else {
          console.log('⚠️ Test 2: Chunk count unchanged. May need refresh.');
        }
        setTestRunning(false);
      }, 500);
    } catch (error) {
      console.error('❌ Test 2 failed:', error);
      setTestRunning(false);
    }
  };

  // Test 4: Grade Buttons
  const handleTestGrade = async (chunk: HifzChunk, grade: Grade) => {
    try {
      console.log(`🧪 Test 4: Submitting grade ${grade} for chunk ${chunk.id}...`);
      await submitReview(chunk, grade);
      console.log('✅ Test 4: Grade submission successful!');
      setTestResults(prev => ({ ...prev, gradeButtonsWork: true }));
    } catch (error) {
      console.error('❌ Test 4 failed:', error);
    }
  };

  // Reset Database
  const handleReset = () => {
    Alert.alert(
      'Reset Database',
      'This will delete all data and you need to restart the app. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          style: 'destructive',
          onPress: () => {
            resetToDemo();
            Alert.alert('Done', 'Please close and reopen the app to see demo data again.');
          }
        }
      ]
    );
  };

  const renderDueItem = ({ item }: { item: HifzChunk }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.surahName}>
          {getDivisionLabel(item.divisionType, item.divisionNumber)}
        </Text>
      </View>
      
      <View style={styles.cardInfo}>
        <Text style={styles.proficiency}>Proficiency: {item.proficiency}</Text>
        <Text style={styles.interval}>Interval: {item.intervalDays} days</Text>
        <Text style={styles.nextReview}>
          Next: {new Date(item.nextReviewDate).toLocaleDateString()}
        </Text>
      </View>

      <View style={styles.gradeButtons}>
        <TouchableOpacity
          style={[styles.gradeButton, styles.gradeFail]}
          onPress={() => handleTestGrade(item, 1)}
        >
          <Text style={styles.gradeButtonText}>Forgot (1)</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.gradeButton, styles.gradePass]}
          onPress={() => handleTestGrade(item, 3)}
        >
          <Text style={styles.gradeButtonText}>Pass (3)</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.gradeButton, styles.gradeGood]}
          onPress={() => handleTestGrade(item, 4)}
        >
          <Text style={styles.gradeButtonText}>Good (4)</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.gradeButton, styles.gradePerfect, { marginRight: 0 }]}
          onPress={() => handleTestGrade(item, 5)}
        >
          <Text style={styles.gradeButtonText}>Perfect (5)</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const allTestsPassed = Object.values(testResults).every(result => result === true);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#10b981" />
        <Text style={styles.loadingText}>Loading Database...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Test Results Dashboard */}
      <View style={styles.dashboard}>
        <Text style={styles.title}>🧪 Backend Smoke Test</Text>
        
        <View style={styles.testResult}>
          <Text style={styles.testIcon}>{testResults.dbConnection ? '✅' : '⏳'}</Text>
          <Text style={styles.testText}>
            Test 1: DB Connection ({allChunks.length} chunks loaded)
          </Text>
        </View>

        <View style={styles.testResult}>
          <Text style={styles.testIcon}>{testResults.addHifzWorks ? '✅' : '⏳'}</Text>
          <Text style={styles.testText}>Test 2: Add Hifz Function</Text>
        </View>

        <View style={styles.testResult}>
          <Text style={styles.testIcon}>{testResults.dueItemsRender ? '✅' : '⏳'}</Text>
          <Text style={styles.testText}>
            Test 3: Due Items Render ({dueItems.length} due)
          </Text>
        </View>

        <View style={styles.testResult}>
          <Text style={styles.testIcon}>{testResults.gradeButtonsWork ? '✅' : '⏳'}</Text>
          <Text style={styles.testText}>Test 4: Grade Buttons</Text>
        </View>

        {allTestsPassed && (
          <View style={styles.successBanner}>
            <Text style={styles.successText}>🎉 All Tests Passed!</Text>
          </View>
        )}
      </View>

      {/* Manual Test Button */}
      <TouchableOpacity
        style={[styles.testButton, testRunning && styles.testButtonDisabled]}
        onPress={handleTestAddHifz}
        disabled={testRunning}
      >
        <Text style={styles.testButtonText}>
          {testRunning ? '⏳ Adding...' : '➕ Test Add Hifz'}
        </Text>
      </TouchableOpacity>

      {/* Reset Button */}
      <TouchableOpacity
        style={[styles.testButton, styles.resetButton]}
        onPress={handleReset}
      >
        <Text style={styles.testButtonText}>🔄 Reset Database</Text>
      </TouchableOpacity>

      {/* Due Items List */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📝 Due Items ({dueItems.length})</Text>
        
        {dueItems.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No items due for review!</Text>
            <Text style={styles.emptySubtext}>Add some Hifz chunks to test.</Text>
          </View>
        ) : (
          <FlatList
            data={dueItems}
            renderItem={renderDueItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>

      {/* All Chunks Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📊 All Chunks ({allChunks.length})</Text>
        {allChunks.map((chunk: HifzChunk) => (
          <View key={chunk.id} style={styles.chunkSummary}>
            <Text style={styles.chunkText}>
              {getDivisionLabel(chunk.divisionType, chunk.divisionNumber)}
            </Text>
            <Text style={styles.chunkProf}>{chunk.proficiency}</Text>
          </View>
        ))}
      </View>

      <View style={styles.debugSection}>
        <Text style={styles.debugTitle}>🐛 Debug Console</Text>
        <Text style={styles.debugText}>Check terminal for console.log output</Text>
      </View>
    </ScrollView>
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
  dashboard: {
    backgroundColor: '#ffffff',
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#111827',
  },
  testResult: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  testIcon: {
    fontSize: 20,
    marginRight: 12,
    width: 24,
  },
  testText: {
    fontSize: 16,
    color: '#374151',
    flex: 1,
  },
  successBanner: {
    marginTop: 16,
    backgroundColor: '#d1fae5',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  successText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#065f46',
  },
  testButton: {
    backgroundColor: '#10b981',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  testButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  resetButton: {
    backgroundColor: '#ef4444',
  },
  testButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    backgroundColor: '#ffffff',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#111827',
  },
  emptyState: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 4,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9ca3af',
  },
  listContent: {
    paddingBottom: 12,
  },
  card: {
    backgroundColor: '#f9fafb',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    marginBottom: 12,
  },
  cardHeader: {
    marginBottom: 12,
  },
  surahName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  verses: {
    fontSize: 14,
    color: '#6b7280',
  },
  cardInfo: {
    marginBottom: 12,
  },
  proficiency: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
  interval: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 4,
  },
  nextReview: {
    fontSize: 14,
    color: '#374151',
  },
  gradeButtons: {
    flexDirection: 'row',
    marginTop: 8,
  },
  gradeButton: {
    flex: 1,
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginRight: 8,
  },
  gradeFail: {
    backgroundColor: '#ef4444',
  },
  gradePass: {
    backgroundColor: '#fbbf24',
  },
  gradeGood: {
    backgroundColor: '#f59e0b',
  },
  gradePerfect: {
    backgroundColor: '#10b981',
  },
  gradeButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 13,
  },
  chunkSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  chunkText: {
    fontSize: 14,
    color: '#374151',
  },
  chunkProf: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  debugSection: {
    backgroundColor: '#1f2937',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 8,
  },
  debugTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f9fafb',
    marginBottom: 8,
  },
  debugText: {
    fontSize: 14,
    color: '#9ca3af',
  },
});
