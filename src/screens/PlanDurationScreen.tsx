import React, { useState, useEffect } from 'react';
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
import AsyncStorage from '@react-native-async-storage/async-storage';
import AnimatedHeaderProgress from '../shared/components/AnimatedHeaderProgress';

type DurationOption = '7' | '10' | '14' | '21' | 'custom';

const DURATION_META: Record<Exclude<DurationOption, 'custom'>, { label: string; desc: string; icon: string }> = {
  '7':  { label: '7 days',  desc: 'Quick refresh cycle',        icon: '📅' },
  '10': { label: '10 days', desc: 'Short but steady',           icon: '📅' },
  '14': { label: '14 days', desc: 'Balanced revision plan',     icon: '📅' },
  '21': { label: '21 days', desc: 'Gentle, thorough coverage',  icon: '📅' },
};

export default function PlanDurationScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();

  const [selectedDuration, setSelectedDuration] = useState<DurationOption>('14');
  const [customDays, setCustomDays] = useState('21');
  const [dailySessions, setDailySessions] = useState('2');

  const divisionsCount = (route.params?.divisions ?? []).length;

  // Load persisted daily_sessions from previous screen
  useEffect(() => {
    (async () => {
      const sess = await AsyncStorage.getItem('daily_sessions');
      if (sess) setDailySessions(sess);
    })();
  }, []);

  // Clamp custom input to 1-21
  const handleCustomChange = (value: string) => {
    const cleaned = value.replace(/[^0-9]/g, '');
    if (cleaned && parseInt(cleaned, 10) > 21) {
      setCustomDays('21');
    } else {
      setCustomDays(cleaned);
    }
  };

  const parsedCustom = parseInt(customDays, 10);
  const customIsValid =
    selectedDuration !== 'custom' ||
    (!!customDays && Number.isInteger(parsedCustom) && parsedCustom >= 1 && parsedCustom <= 21);

  const planDays =
    selectedDuration === 'custom'
      ? customIsValid ? parsedCustom : 0
      : parseInt(selectedDuration, 10);

  const sessionsNum = parseInt(dailySessions, 10) || 2;
  const unitsPerSession =
    planDays > 0 && sessionsNum > 0 && divisionsCount > 0
      ? Math.max(1, Math.round(divisionsCount / (sessionsNum * planDays)))
      : 0;

  const handleContinue = async () => {
    if (!customIsValid || planDays <= 0) return;

    await AsyncStorage.setItem('plan_days', planDays.toString());

    navigation.navigate('TimeSlots', {
      divisions: route.params?.divisions ?? [],
      daily_sessions: route.params?.daily_sessions ?? sessionsNum,
      plan_days: planDays,
    });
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
          <Text style={styles.headerTitle}>How long is your plan?</Text>
          <AnimatedHeaderProgress currentStep={5} totalSteps={7} />
        </View>

        {/* Main Heading */}
        <View style={styles.headingContainer}>
          <Text style={styles.mainHeading}>How long is your</Text>
          <Text style={styles.mainHeading}>Hifdh revision plan?</Text>
          <Text style={styles.subtitle}>
            Based on your {dailySessions} sessions/day, here's the preview:
          </Text>
        </View>

        {/* Duration Options */}
        <View style={styles.optionsContainer}>
          {(['7', '10', '14', '21'] as Exclude<DurationOption, 'custom'>[]).map((key) => {
            const meta = DURATION_META[key];
            const isActive = selectedDuration === key;
            return (
              <TouchableOpacity
                key={key}
                style={[styles.durationCard, isActive && styles.durationCardActive]}
                onPress={() => setSelectedDuration(key)}
              >
                <View style={[styles.iconContainer, isActive && styles.iconContainerActive]}>
                  <Text style={styles.calendarIcon}>{meta.icon}</Text>
                </View>
                <View style={styles.durationContent}>
                  <Text style={[styles.durationTitle, isActive && styles.durationTitleActive]}>
                    {meta.label}
                  </Text>
                  <Text style={[styles.durationDescription, isActive && styles.durationDescriptionActive]}>
                    {meta.desc}
                  </Text>
                </View>
                <View style={[styles.radioButton, isActive && styles.radioButtonActive]}>
                  {isActive && <Text style={styles.checkmark}>✓</Text>}
                </View>
              </TouchableOpacity>
            );
          })}

          {/* Custom */}
          <TouchableOpacity
            style={[styles.durationCard, selectedDuration === 'custom' && styles.durationCardActive]}
            onPress={() => setSelectedDuration('custom')}
          >
            <View style={[styles.iconContainer, selectedDuration === 'custom' && styles.iconContainerActive]}>
              <Text style={styles.editIcon}>✏️</Text>
            </View>
            <View style={styles.durationContent}>
              <Text style={[styles.durationTitle, selectedDuration === 'custom' && styles.durationTitleActive]}>
                Custom{'\n'}(max 21 days)
              </Text>
              <Text style={[styles.durationDescription, selectedDuration === 'custom' && styles.durationDescriptionActive]}>
                Set your own timeline
              </Text>
            </View>
            <View style={[styles.radioButton, selectedDuration === 'custom' && styles.radioButtonActive]}>
              {selectedDuration === 'custom' && <Text style={styles.checkmark}>✓</Text>}
            </View>
          </TouchableOpacity>

          {selectedDuration === 'custom' && (
            <View>
              <TextInput
                style={[styles.customInput, !customIsValid && styles.customInputError]}
                value={customDays}
                onChangeText={handleCustomChange}
                keyboardType="number-pad"
                returnKeyType="done"
                placeholder="Enter number of days (1-21)"
                placeholderTextColor="#9ca3af"
                onSubmitEditing={Keyboard.dismiss}
              />
              {!customIsValid && (
                <Text style={styles.customErrorText}>Please enter a number of days between 1 and 21.</Text>
              )}
            </View>
          )}
        </View>

        {/* Dynamic Preview */}
        {planDays > 0 && divisionsCount > 0 && (
          <View style={styles.previewCard}>
            <Text style={styles.previewLabel}>YOUR PLAN PREVIEW</Text>
            <View style={styles.previewContent}>
              <Text style={styles.previewText}>
                <Text style={styles.previewBold}>{divisionsCount} units</Text>
                <Text> ÷ {dailySessions} sessions/day ÷ {planDays} days</Text>
              </Text>
              <Text style={styles.previewText}>
                <Text> = </Text>
                <Text style={styles.previewHighlight}>~{unitsPerSession} unit{unitsPerSession !== 1 ? 's' : ''} per session</Text>
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
      </TouchableWithoutFeedback>

      {/* Bottom Button */}
      <View style={[styles.bottomContainer, { paddingBottom: Math.max(insets.bottom + 12, 20) }]}>
        <TouchableOpacity
          style={[styles.continueButton, (!customIsValid || planDays <= 0) && styles.continueButtonDisabled]}
          onPress={handleContinue}
          disabled={!customIsValid || planDays <= 0}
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
    backgroundColor: '#fff',
  },
  contentContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 24,
    marginBottom: 24,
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0a0a0a',
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 14,
    color: '#525252',
    marginTop: 8,
    lineHeight: 22.75,
  },
  optionsContainer: {
    gap: 12,
    marginBottom: 24,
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
    marginTop: -2,
  },
  customInputError: {
    borderColor: '#ef4444',
  },
  customErrorText: {
    marginTop: 6,
    fontSize: 12,
    color: '#dc2626',
  },
  durationCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: '#e5e5e5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    alignItems: 'center',
  },
  durationCardActive: {
    borderColor: '#099',
    backgroundColor: '#10b981',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#d0fae5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  iconContainerActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  calendarIcon: {
    fontSize: 24,
  },
  editIcon: {
    fontSize: 24,
  },
  durationContent: {
    flex: 1,
    gap: 4,
  },
  durationTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#171717',
    lineHeight: 28,
  },
  durationTitleActive: {
    color: '#fff',
  },
  durationDescription: {
    fontSize: 14,
    color: '#525252',
    lineHeight: 20,
  },
  durationDescriptionActive: {
    color: 'rgba(255, 255, 255, 0.9)',
  },
  radioButton: {
    width: 28,
    height: 28,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#d4d4d4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonActive: {
    backgroundColor: '#fff',
    borderColor: '#fff',
  },
  checkmark: {
    fontSize: 18,
    color: '#10b981',
  },
  previewCard: {
    borderWidth: 1,
    borderColor: '#bedbff',
    backgroundColor: '#eff6ff',
    borderRadius: 16,
    padding: 21,
    gap: 12,
  },
  previewLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1447e6',
    letterSpacing: 0.3,
  },
  previewContent: {
    gap: 8,
  },
  previewText: {
    fontSize: 14,
    color: '#404040',
    lineHeight: 22.75,
  },
  previewBold: {
    fontWeight: 'bold',
  },
  previewHighlight: {
    fontWeight: 'bold',
    color: '#10b981',
  },
  bottomContainer: {
    borderTopWidth: 1,
    borderTopColor: '#f5f5f5',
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
