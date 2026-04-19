import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

interface AnimatedHeaderProgressProps {
  currentStep: number;
  totalSteps: number;
}

export default function AnimatedHeaderProgress({
  currentStep,
  totalSteps,
}: AnimatedHeaderProgressProps) {
  const animatedProgress = useRef(new Animated.Value(0)).current;
  const safeProgress = Math.min(1, Math.max(0, currentStep / Math.max(totalSteps, 1)));

  useEffect(() => {
    Animated.timing(animatedProgress, {
      toValue: safeProgress,
      duration: 320,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [animatedProgress, safeProgress]);

  const width = animatedProgress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.track}>
      <Animated.View style={[styles.fill, { width }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '62%',
    height: 4,
    borderRadius: 100,
    backgroundColor: '#d4d4d4',
    alignSelf: 'center',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 100,
    backgroundColor: '#10b981',
  },
});
