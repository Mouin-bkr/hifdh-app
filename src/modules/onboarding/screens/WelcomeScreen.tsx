import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, PanResponder, TouchableOpacity, Pressable, Animated, Easing } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppPreferences } from '../../../context/AppPreferencesContext';
import AnimatedHeaderProgress from '../../../shared/components/AnimatedHeaderProgress';

export default function WelcomeScreen() {
  const navigation = useNavigation<any>();
  const { language, setLanguage, isRTL } = useAppPreferences();
  const dotOne = useRef(new Animated.Value(0)).current;
  const dotTwo = useRef(new Animated.Value(0)).current;
  const dotThree = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animateDot = (dot: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(dot, {
            toValue: 1,
            duration: 220,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(dot, {
            toValue: 0,
            duration: 260,
            easing: Easing.inOut(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.delay(380),
        ]),
      );

    const first = animateDot(dotOne, 0);
    const second = animateDot(dotTwo, 120);
    const third = animateDot(dotThree, 240);

    first.start();
    second.start();
    third.start();

    return () => {
      first.stop();
      second.stop();
      third.stop();
    };
  }, [dotOne, dotTwo, dotThree]);

  const goNext = () => navigation.navigate('Mission');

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

  const dotTranslate = (dot: Animated.Value) =>
    dot.interpolate({
      inputRange: [0, 1],
      outputRange: [0, -5],
    });

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <Pressable style={styles.pressable} onPress={goNext} {...panResponder.panHandlers}>
        <View style={styles.header}>
          <AnimatedHeaderProgress currentStep={1} totalSteps={3} />
        </View>

        {/* Logo/Icon */}
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <View style={styles.logoInner} />
          </View>
        </View>

        {/* Text Content */}
        <View style={styles.textContent}>
          <Text style={[styles.welcomeLabel, isRTL && styles.rtlText]}>{language === 'ar' ? 'مرحباً' : 'WELCOME'}</Text>
          <Text style={[styles.heading, isRTL && styles.rtlText]}>
            {language === 'ar' ? 'رحلتك المخصصة' : 'Your personalized'}
          </Text>
          <Text style={[styles.heading, isRTL && styles.rtlText]}>
            {language === 'ar' ? 'لحفظ القرآن' : 'Quran memorization'}
          </Text>
          <Text style={[styles.heading, isRTL && styles.rtlText]}>{language === 'ar' ? 'تبدأ الآن' : 'journey'}</Text>

          {/* Language Selector */}
          <View style={styles.languageSelector}>
            <TouchableOpacity
              style={language === 'en' ? styles.languageButtonActive : styles.languageButtonInactive}
              onPress={(event) => {
                event.stopPropagation();
                setLanguage('en');
              }}
              activeOpacity={0.9}
            >
              <Text style={language === 'en' ? styles.languageTextActive : styles.languageTextInactive}>EN</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={language === 'ar' ? styles.languageButtonActive : styles.languageButtonInactive}
              onPress={(event) => {
                event.stopPropagation();
                setLanguage('ar');
              }}
              activeOpacity={0.9}
            >
              <Text style={language === 'ar' ? styles.languageTextActive : styles.languageTextInactive}>AR</Text>
            </TouchableOpacity>
          </View>

          <Text style={[styles.subtitle, isRTL && styles.rtlText]}>
            {language === 'ar'
              ? 'ابدأ باللغة التي تشعر معها براحة أكبر'
              : "Start in the language you're most comfortable with"}
          </Text>
        </View>

        {/* Bottom Indicators */}
        <View style={styles.bottomContainer}>
          <View style={styles.indicators}>
            <Animated.View style={[styles.indicatorActive, { transform: [{ translateY: dotTranslate(dotOne) }] }]} />
            <Animated.View style={[styles.indicatorInactive, { transform: [{ translateY: dotTranslate(dotTwo) }] }]} />
            <Animated.View style={[styles.indicatorInactive, { transform: [{ translateY: dotTranslate(dotThree) }] }]} />
          </View>
          <Text style={styles.swipeText}>{language === 'ar' ? 'اسحب أو اضغط للمتابعة' : 'Swipe or tap to continue'}</Text>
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
  pressable: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 14,
    paddingBottom: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  logo: {
    width: 96,
    height: 96,
    borderRadius: 24,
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
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#10b981',
    opacity: 0.2,
  },
  textContent: {
    flex: 1,
    alignItems: 'center',
  },
  rtlText: {
    writingDirection: 'rtl',
    textAlign: 'center',
  },
  welcomeLabel: {
    fontSize: 14,
    fontWeight: '400',
    color: '#10b981',
    letterSpacing: 0.35,
    textTransform: 'uppercase',
    marginBottom: 32,
  },
  heading: {
    fontSize: 30,
    fontWeight: '700',
    color: '#0a0a0a',
    textAlign: 'center',
    lineHeight: 37.5,
  },
  languageSelector: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    borderRadius: 14,
    padding: 6,
    marginTop: 32,
    gap: 6,
  },
  languageButtonActive: {
    backgroundColor: '#fff',
    paddingHorizontal: 31,
    paddingVertical: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  languageTextActive: {
    fontSize: 14,
    fontWeight: '700',
    color: '#171717',
  },
  languageButtonInactive: {
    paddingHorizontal: 31,
    paddingVertical: 10,
    borderRadius: 10,
  },
  languageTextInactive: {
    fontSize: 14,
    fontWeight: '700',
    color: '#525252',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '400',
    color: '#737373',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 20,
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
