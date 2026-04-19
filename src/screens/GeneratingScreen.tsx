import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Easing } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AnimatedHeaderProgress from '../shared/components/AnimatedHeaderProgress';
import { useHifzData } from '../hooks/useHifzData';
import { HifzRepository } from '../services/HifzRepository';
// @ts-ignore
import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_INPUTS_KEY = 'hifz_onboarding_plan_inputs';

export default function GeneratingScreen() {
  const navigation = useNavigation<any>();
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const checkScale = useRef(new Animated.Value(0.9)).current;
  const hasStartedGeneration = useRef(false);
  const { generateFromOnboarding } = useHifzData();

  useEffect(() => {
    if (hasStartedGeneration.current) {
      return;
    }

    hasStartedGeneration.current = true;

    const generate = async () => {
      setProgress(15);

      try {
        const raw = await AsyncStorage.getItem(ONBOARDING_INPUTS_KEY);
        const parsed = raw ? JSON.parse(raw) : null;

        const realInputs = {
          divisions: Array.isArray(parsed?.divisions) ? parsed.divisions : [],
          daily_sessions: Number(parsed?.daily_sessions ?? 2),
          plan_days: Number(parsed?.plan_days ?? 14),
        };

        await HifzRepository.clearAllChunks();
        await HifzRepository.clearReviewHistory();
        console.log('🧹 Cleared old plan. Starting fresh generation...');

        setProgress(45);
        const generated = await generateFromOnboarding(realInputs);
        setProgress(85);

        const dueItems = await HifzRepository.getDueChunks();
        console.log('[PLAN] Generated chunk count:', generated.length);
        console.log('[PLAN] First 3 due items:', dueItems.slice(0, 3));

        setProgress(100);
        setIsComplete(true);
      } catch (error) {
        console.error('[PLAN] Failed to generate from onboarding', error);
      }
    };

    generate();
  }, []);

  useEffect(() => {
    if (!isComplete) {
      return;
    }

    Animated.sequence([
      Animated.timing(checkScale, {
        toValue: 1.08,
        duration: 220,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(checkScale, {
        toValue: 1,
        duration: 180,
        easing: Easing.inOut(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.navigate('MainTabs', { screen: 'Home' });
    }, 1100);

    return () => clearTimeout(timer);
  }, [checkScale, isComplete, navigation]);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View style={styles.contentContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Creating your plan...</Text>
          <AnimatedHeaderProgress currentStep={7} totalSteps={7} />
        </View>

        {/* Progress Circle */}
        <View style={styles.progressSection}>
          <View style={styles.progressCircle}>
            {isComplete ? (
              <Animated.View style={[styles.checkContainer, { transform: [{ scale: checkScale }] }]}>
                <Text style={styles.checkText}>✓</Text>
              </Animated.View>
            ) : (
              <View style={styles.loadingDot} />
            )}
            <Text style={styles.progressPercentage}>{progress}%</Text>
            <Text style={styles.progressLabel}>{isComplete ? 'Plan complete' : 'Almost ready!'}</Text>
          </View>
        </View>

        {/* Instructions */}
        <View style={styles.instructionsContainer}>
          <Text style={styles.instructionText}>
            We're balancing your goals, available time, and revision preferences.
          </Text>
          <Text style={styles.instructionSubtext}>
            This takes just a few seconds. You're almost there.
          </Text>
        </View>

        {/* Feature Cards */}
        <View style={styles.featuresContainer}>
          <View style={styles.featureCard}>
            <View style={[styles.featureIcon, { backgroundColor: '#10b981' }]}>
              <Text style={styles.featureIconText}>📚</Text>
            </View>
            <Text style={styles.featureText}>Daily memorization blocks</Text>
          </View>

          <View style={styles.featureCard}>
            <View style={[styles.featureIcon, { backgroundColor: '#0eb8aa' }]}>
              <Text style={styles.featureIconText}>🔄</Text>
            </View>
            <Text style={styles.featureText}>Smart revision schedule</Text>
          </View>

          <View style={styles.featureCard}>
            <View style={[styles.featureIcon, { backgroundColor: '#ad46ff' }]}>
              <Text style={styles.featureIconText}>🔔</Text>
            </View>
            <Text style={styles.featureText}>Prayer-time reminders</Text>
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
    backgroundColor: '#ecfdf5',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    paddingTop: 24,
    marginBottom: 40,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0a0a0a',
    textAlign: 'center',
    marginBottom: 8,
  },
  progressSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  progressCircle: {
    width: 208,
    height: 208,
    borderRadius: 104,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 40,
    elevation: 8,
  },
  loadingDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#10b981',
    opacity: 0.65,
  },
  checkContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#10b981',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: {
    fontSize: 28,
    color: '#ffffff',
    fontWeight: '700',
    marginTop: -2,
  },
  progressPercentage: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#10b981',
    marginTop: 16,
  },
  progressLabel: {
    fontSize: 14,
    color: '#525252',
    marginTop: 8,
  },
  instructionsContainer: {
    marginBottom: 32,
    gap: 12,
  },
  instructionText: {
    fontSize: 16,
    color: '#404040',
    textAlign: 'center',
    lineHeight: 26,
  },
  instructionSubtext: {
    fontSize: 14,
    color: '#737373',
    textAlign: 'center',
    lineHeight: 20,
  },
  featuresContainer: {
    gap: 12,
  },
  featureCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderWidth: 1,
    borderColor: '#d0fae5',
    borderRadius: 14,
    padding: 13,
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureIconText: {
    fontSize: 20,
  },
  featureText: {
    fontSize: 14,
    color: '#404040',
    lineHeight: 20,
  },
});
