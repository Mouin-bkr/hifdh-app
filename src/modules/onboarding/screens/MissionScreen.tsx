import React from 'react';
import { View, Text, StyleSheet, PanResponder, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AnimatedHeaderProgress from '../../../shared/components/AnimatedHeaderProgress';
import { useAppPreferences } from '../../../context/AppPreferencesContext';

export default function MissionScreen() {
  const navigation = useNavigation<any>();
  const { isRTL } = useAppPreferences();
  const goNext = () => navigation.navigate('Features');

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
          <AnimatedHeaderProgress currentStep={2} totalSteps={3} />
        </View>

        {/* Logo/Icon */}
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <View style={styles.logoInner} />
          </View>
        </View>

        {/* Text Content */}
        <View style={styles.textContent}>
          <Text style={[styles.heading, isRTL && styles.rtlText]}>Your personal Hifz</Text>
          <Text style={[styles.heading, isRTL && styles.rtlText]}>planning assistant</Text>

          {/* Ayah Card */}
          <View style={styles.ayahCard}>
            <Text style={[styles.ayahArabic, isRTL && styles.rtlText]}>وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ</Text>
            <Text style={[styles.ayahTranslation, isRTL && styles.rtlText]}>
              "And We have certainly made the Qur'an easy for remembrance"
            </Text>
            <Text style={styles.ayahReference}>Surah Al-Qamar, 54:17</Text>
          </View>

          <Text style={[styles.description, isRTL && styles.rtlText]}>
            We help you plan, revise, and track your Quran memorization journey
          </Text>
        </View>

        {/* Bottom Indicators */}
        <View style={styles.bottomContainer}>
          <View style={styles.indicators}>
            <View style={styles.indicatorInactive} />
            <View style={styles.indicatorActive} />
            <View style={styles.indicatorInactive} />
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
    paddingBottom: 10,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 32,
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
  textContent: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 28,
  },
  rtlText: {
    writingDirection: 'rtl',
    textAlign: 'center',
  },
  heading: {
    fontSize: 30,
    fontWeight: '700',
    color: '#0a0a0a',
    textAlign: 'center',
    lineHeight: 36,
  },
  ayahCard: {
    backgroundColor: '#f9fafb',
    borderRadius: 16,
    padding: 25,
    marginTop: 32,
    marginBottom: 24,
    alignItems: 'center',
    width: '100%',
  },
  ayahArabic: {
    fontSize: 24,
    fontWeight: '600',
    color: '#0a0a0a',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 39,
  },
  ayahTranslation: {
    fontSize: 14,
    fontWeight: '400',
    color: '#525252',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 16,
  },
  ayahReference: {
    fontSize: 12,
    fontWeight: '400',
    color: '#737373',
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    fontWeight: '400',
    color: '#525252',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 16,
  },
  bottomContainer: {
    alignItems: 'center',
    paddingBottom: 36,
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
