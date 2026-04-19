import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import AnimatedHeaderProgress from '../shared/components/AnimatedHeaderProgress';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_INPUTS_KEY = 'hifz_onboarding_plan_inputs';

export default function TimeSlotsScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const [selectedTimes, setSelectedTimes] = useState<string[]>(['fajr', 'maghrib-isha']);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customTime, setCustomTime] = useState('');

  const normalizedTime = customTime.trim();
  const customTimeValid =
    !showCustomInput || /^([01]?\d|2[0-3]):([0-5]\d)$/.test(normalizedTime);

  const toggleTime = (time: string) => {
    if (selectedTimes.includes(time)) {
      setSelectedTimes(selectedTimes.filter(t => t !== time));
    } else {
      setSelectedTimes([...selectedTimes, time]);
    }
  };

  const handleContinue = async () => {
    if (!customTimeValid) {
      return;
    }

    const realInputs = {
      divisions: route.params?.divisions ?? [],
      daily_sessions: route.params?.daily_sessions ?? 2,
      plan_days: route.params?.plan_days ?? 14,
    };

    try {
      await AsyncStorage.setItem(ONBOARDING_INPUTS_KEY, JSON.stringify(realInputs));
    } catch (error) {
      console.error('Failed to persist onboarding inputs', error);
    }

    navigation.navigate('Generating');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 12 : 0}
      >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScrollView contentContainerStyle={styles.contentContainer} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>When do you revise?</Text>
          <AnimatedHeaderProgress currentStep={6} totalSteps={7} />
        </View>

        {/* Main Heading */}
        <View style={styles.headingContainer}>
          <Text style={styles.mainHeading}>When should we remind you to revise?</Text>
          <Text style={styles.subtitle}>
            Choose prayer times for daily Hifz review notifications (e.g., "Revise now!" after Fajr)
          </Text>
        </View>

        {/* Prayer Time Options */}
        <View style={styles.optionsContainer}>
          {/* After Fajr - Selected */}
          <TouchableOpacity 
            style={[styles.timeCard, selectedTimes.includes('fajr') && styles.timeCardActive]}
            onPress={() => toggleTime('fajr')}
          >
            <View style={[
              styles.iconContainer,
              selectedTimes.includes('fajr') && styles.iconContainerActive
            ]}>
              <Text style={styles.iconText}>🌅</Text>
            </View>
            <View style={styles.timeContent}>
              <Text style={[
                styles.timeTitle,
                selectedTimes.includes('fajr') && styles.timeTitleActive
              ]}>
                After Fajr
              </Text>
              <Text style={[
                styles.timeDescription,
                selectedTimes.includes('fajr') && styles.timeDescriptionActive
              ]}>
                Morning review ~6:30 AM, perfect start
              </Text>
            </View>
            {selectedTimes.includes('fajr') && (
              <View style={styles.checkmarkContainer}>
                <Text style={styles.checkmark}>✓</Text>
              </View>
            )}
          </TouchableOpacity>

          {/* After Dhuhr */}
          <TouchableOpacity 
            style={[styles.timeCard, selectedTimes.includes('dhuhr') && styles.timeCardActive]}
            onPress={() => toggleTime('dhuhr')}
          >
            <View style={[
              styles.iconContainer,
              selectedTimes.includes('dhuhr') && styles.iconContainerActive
            ]}>
              <Text style={styles.iconText}>☀️</Text>
            </View>
            <View style={styles.timeContent}>
              <Text style={[
                styles.timeTitle,
                selectedTimes.includes('dhuhr') && styles.timeTitleActive
              ]}>
                After Dhuhr
              </Text>
              <Text style={[
                styles.timeDescription,
                selectedTimes.includes('dhuhr') && styles.timeDescriptionActive
              ]}>
                Midday break ~1:00 PM, recharge focus
              </Text>
            </View>
            {selectedTimes.includes('dhuhr') && (
              <View style={styles.checkmarkContainer}>
                <Text style={styles.checkmark}>✓</Text>
              </View>
            )}
          </TouchableOpacity>

          {/* After Asr */}
          <TouchableOpacity 
            style={[styles.timeCard, selectedTimes.includes('asr') && styles.timeCardActive]}
            onPress={() => toggleTime('asr')}
          >
            <View style={[
              styles.iconContainer,
              selectedTimes.includes('asr') && styles.iconContainerActive
            ]}>
              <Text style={styles.iconText}>🌤️</Text>
            </View>
            <View style={styles.timeContent}>
              <Text style={[
                styles.timeTitle,
                selectedTimes.includes('asr') && styles.timeTitleActive
              ]}>
                After Asr
              </Text>
              <Text style={[
                styles.timeDescription,
                selectedTimes.includes('asr') && styles.timeDescriptionActive
              ]}>
                Afternoon session ~4:30 PM, steady progress
              </Text>
            </View>
            {selectedTimes.includes('asr') && (
              <View style={styles.checkmarkContainer}>
                <Text style={styles.checkmark}>✓</Text>
              </View>
            )}
          </TouchableOpacity>

          {/* After Maghrib / Isha - Selected */}
          <TouchableOpacity 
            style={[styles.timeCard, selectedTimes.includes('maghrib-isha') && styles.timeCardActive]}
            onPress={() => toggleTime('maghrib-isha')}
          >
            <View style={[
              styles.iconContainer,
              selectedTimes.includes('maghrib-isha') && styles.iconContainerActive
            ]}>
              <Text style={styles.iconText}>🌙</Text>
            </View>
            <View style={styles.timeContent}>
              <Text style={[
                styles.timeTitle,
                selectedTimes.includes('maghrib-isha') && styles.timeTitleActive
              ]}>
                After Maghrib / Isha
              </Text>
              <Text style={[
                styles.timeDescription,
                selectedTimes.includes('maghrib-isha') && styles.timeDescriptionActive
              ]}>
                Evening review ~8:00 PM, peaceful reflection
              </Text>
            </View>
            {selectedTimes.includes('maghrib-isha') && (
              <View style={styles.checkmarkContainer}>
                <Text style={styles.checkmark}>✓</Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Add Custom Time */}
          <TouchableOpacity
            style={[styles.customTimeButton, showCustomInput && styles.customTimeButtonActive]}
            onPress={() => setShowCustomInput((prev) => !prev)}
          >
            <Text style={styles.customTimeIcon}>➕</Text>
            <Text style={styles.customTimeText}>Add Custom Time</Text>
          </TouchableOpacity>

          {showCustomInput && (
            <View style={styles.customInputContainer}>
              <TextInput
                style={[styles.customInput, !customTimeValid && styles.customInputError]}
                value={customTime}
                onChangeText={setCustomTime}
                keyboardType="numbers-and-punctuation"
                placeholder="Enter time (HH:MM)"
                placeholderTextColor="#9ca3af"
                returnKeyType="done"
                onSubmitEditing={Keyboard.dismiss}
              />
              {!customTimeValid && (
                <Text style={styles.customErrorText}>Please enter time in 24h format like 06:30 or 20:15.</Text>
              )}
            </View>
          )}

          {/* Helper Text */}
          <Text style={styles.helperText}>
            We'll send gentle notifications to keep your Hifz consistent 🕌
          </Text>
        </View>
      </ScrollView>
      </TouchableWithoutFeedback>

      {/* Bottom Button */}
      <View style={[styles.bottomContainer, { paddingBottom: Math.max(insets.bottom + 12, 20) }]}>
        <TouchableOpacity 
          style={[styles.continueButton, !customTimeValid && styles.continueButtonDisabled]}
          onPress={handleContinue}
          disabled={!customTimeValid}
        >
          <Text style={styles.continueButtonText}>Continue →</Text>
        </TouchableOpacity>
      </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecfdf5',
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 24,
    marginBottom: 32,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0a0a0a',
    textAlign: 'center',
    marginBottom: 8,
  },
  headingContainer: {
    marginBottom: 24,
  },
  mainHeading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#0a0a0a',
    textAlign: 'center',
    lineHeight: 36,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#525252',
    textAlign: 'center',
    lineHeight: 26,
  },
  optionsContainer: {
    gap: 16,
    paddingBottom: 20,
  },
  timeCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 22,
    borderWidth: 2,
    borderColor: '#e5e5e5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    alignItems: 'center',
  },
  timeCardActive: {
    borderColor: '#10b981',
    backgroundColor: '#10b981',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  iconContainerActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  iconText: {
    fontSize: 32,
  },
  timeContent: {
    flex: 1,
    gap: 4,
  },
  timeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#171717',
    lineHeight: 28,
  },
  timeTitleActive: {
    color: '#fff',
  },
  timeDescription: {
    fontSize: 14,
    color: '#525252',
    lineHeight: 22.75,
  },
  timeDescriptionActive: {
    color: 'rgba(255, 255, 255, 0.9)',
  },
  checkmarkContainer: {
    width: 28,
    height: 28,
    borderRadius: 100,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  checkmark: {
    fontSize: 18,
    color: '#10b981',
  },
  customTimeButton: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 22,
    borderWidth: 2,
    borderColor: '#d4d4d4',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  customTimeButtonActive: {
    borderColor: '#10b981',
    backgroundColor: '#ecfdf5',
  },
  customInputContainer: {
    marginTop: -8,
  },
  customInput: {
    borderWidth: 2,
    borderColor: '#d4d4d4',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#0a0a0a',
    backgroundColor: '#FFFFFF',
  },
  customInputError: {
    borderColor: '#ef4444',
  },
  customErrorText: {
    marginTop: 6,
    fontSize: 12,
    color: '#dc2626',
  },
  customTimeIcon: {
    fontSize: 24,
  },
  customTimeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#404040',
  },
  helperText: {
    fontSize: 14,
    color: '#737373',
    textAlign: 'center',
    lineHeight: 22.75,
    marginTop: 8,
  },
  bottomContainer: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
    paddingHorizontal: 20,
    paddingTop: 17,
    paddingBottom: 17,
  },
  continueButton: {
    backgroundColor: '#000',
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: '#d4d4d4',
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});
