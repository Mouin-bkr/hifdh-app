import React from 'react';
import { View, Text, StyleSheet, PanResponder, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AnimatedHeaderProgress from '../../../shared/components/AnimatedHeaderProgress';
import { useAppPreferences } from '../../../context/AppPreferencesContext';

export default function FeaturesScreen() {
  const navigation = useNavigation<any>();
  const { isRTL } = useAppPreferences();
  const goNext = () => navigation.navigate('AuthGateway');

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponderCapture: (_, gestureState) =>
      Math.abs(gestureState.dx) > 8 && Math.abs(gestureState.dy) < 24,
    onMoveShouldSetPanResponder: (_, gestureState) =>
      Math.abs(gestureState.dx) > 8 && Math.abs(gestureState.dy) < 24,
    onPanResponderRelease: (_, gestureState) => {
      const canNavigate = Math.abs(gestureState.dy) < 30;
      if (canNavigate && (gestureState.dx < -35 || gestureState.vx < -0.35)) {
        goNext();
      }
    },
  });

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <Pressable style={styles.contentContainer} onPress={goNext} {...panResponder.panHandlers}>
        <View style={styles.header}>
          <AnimatedHeaderProgress currentStep={3} totalSteps={3} />
        </View>

        {/* Logo/Icon */}
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <View style={styles.logoInner} />
          </View>
        </View>

        <Text style={[styles.heading, isRTL && styles.rtlText]}>What you'll get</Text>

        {/* Features List */}
        <View style={styles.featuresContainer}>
          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Text style={styles.featureIconText}>📅</Text>
            </View>
            <View style={styles.featureTextContainer}>
              <Text style={[styles.featureTitle, isRTL && styles.rtlText]}>Hifz Plan Generator</Text>
              <Text style={[styles.featureDescription, isRTL && styles.rtlText]}>
                Create personalized schedules based on your goals
              </Text>
            </View>
          </View>

          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Text style={styles.featureIconText}>📊</Text>
            </View>
            <View style={styles.featureTextContainer}>
              <Text style={[styles.featureTitle, isRTL && styles.rtlText]}>Progress Tracking</Text>
              <Text style={[styles.featureDescription, isRTL && styles.rtlText]}>
                Track every ayah and proficiency over time
              </Text>
            </View>
          </View>

          <View style={styles.featureCard}>
            <View style={styles.featureIcon}>
              <Text style={styles.featureIconText}>🔔</Text>
            </View>
            <View style={styles.featureTextContainer}>
              <Text style={[styles.featureTitle, isRTL && styles.rtlText]}>Daily Reminders & Review</Text>
              <Text style={[styles.featureDescription, isRTL && styles.rtlText]}>
                Smart reminders and review sessions
              </Text>
            </View>
          </View>
        </View>

        {/* Bottom Indicators */}
        <View style={styles.bottomContainer}>
          <View style={styles.indicators}>
            <View style={styles.indicatorInactive} />
            <View style={styles.indicatorInactive} />
            <View style={styles.indicatorActive} />
          </View>
          <Text style={styles.swipeText}>Swipe or tap to continue</Text>
        </View>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingTop: 14,
    paddingBottom: 4,
  },
  contentContainer: {
    flex: 1,
  },
  rtlText: {
    writingDirection: 'rtl',
    textAlign: 'right',
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 24,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: '#d0fae5',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  logoInner: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#10b981',
    opacity: 0.2,
  },
  heading: {
    fontSize: 30,
    fontWeight: '700',
    color: '#0a0a0a',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  featuresContainer: {
    paddingHorizontal: 20,
    gap: 16,
  },
  featureCard: {
    backgroundColor: '#f9fafb',
    borderRadius: 16,
    padding: 21,
    flexDirection: 'row',
    gap: 16,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#e0f2fe',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureIconText: {
    fontSize: 24,
  },
  featureTextContainer: {
    flex: 1,
    gap: 6,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0a0a0a',
    lineHeight: 24,
  },
  featureDescription: {
    fontSize: 14,
    fontWeight: '400',
    color: '#525252',
    lineHeight: 22,
  },
  bottomContainer: {
    alignItems: 'center',
    paddingVertical: 28,
    gap: 8,
  },
  indicators: {
    flexDirection: 'row',
    gap: 8,
  },
  indicatorActive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10b981',
  },
  indicatorInactive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#d4d4d4',
  },
  swipeText: {
    fontSize: 12,
    color: '#a1a1a1',
    marginTop: 8,
  },
});
