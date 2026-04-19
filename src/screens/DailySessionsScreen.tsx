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
import AsyncStorage from '@react-native-async-storage/async-storage';
import AnimatedHeaderProgress from '../shared/components/AnimatedHeaderProgress';

type SessionCount = '1' | '2' | '3' | 'custom' | null;

export default function DailySessionsScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const [selectedSessions, setSelectedSessions] = useState<SessionCount>('2');
  const [customSessions, setCustomSessions] = useState('');

  const parsedCustom = Number.parseInt(customSessions, 10);
  const customIsValid = selectedSessions !== 'custom' || (!!customSessions && Number.isInteger(parsedCustom) && parsedCustom > 0 && parsedCustom <= 10);

  const handleContinue = async () => {
    if (!customIsValid) {
      return;
    }

    const effectiveSessions =
      selectedSessions === 'custom' ? parsedCustom : Number.parseInt(selectedSessions as string, 10);

    // Persist for downstream screens
    await AsyncStorage.setItem('daily_sessions', effectiveSessions.toString());

    navigation.navigate('PlanDuration', {
      divisions: route.params?.divisions ?? [],
      daily_sessions: effectiveSessions,
    });
  };

  const getSessionInfo = () => {
    switch (selectedSessions) {
      case '1':
        return '1 session/day = deep, focused revision';
      case '2':
        return '2 sessions/day = focused reviews without overwhelm';
      case '3':
        return '3 sessions/day = intensive review schedule';
      case 'custom':
        return 'Set your own session count';
      default:
        return '';
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 12 : 0}
      >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>How many sessions per day?</Text>
          <AnimatedHeaderProgress currentStep={4} totalSteps={7} />
        </View>

        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>How many revision{'\n'}sessions per day?</Text>
          <Text style={styles.subtitle}>We'll divide your Hifdh across these sessions</Text>
        </View>

        {/* Session Options */}
        <View style={styles.optionsContainer}>
          <TouchableOpacity
            style={[
              styles.optionCard,
              selectedSessions === '1' && styles.optionCardActive,
            ]}
            onPress={() => setSelectedSessions('1')}
          >
            <View style={styles.optionContent}>
              <Text style={[styles.optionTitle, selectedSessions === '1' && styles.optionTitleActive]}>1 session</Text>
              <Text style={[styles.optionSubtitle, selectedSessions === '1' && styles.optionSubtitleActive]}>Deep, focused revision</Text>
            </View>
            <View
              style={[
                styles.radioCircle,
                selectedSessions === '1' && styles.radioCircleActive,
              ]}
            >
              {selectedSessions === '1' && <Text style={styles.checkmark}>✓</Text>}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionCard,
              selectedSessions === '2' && styles.optionCardActive,
            ]}
            onPress={() => setSelectedSessions('2')}
          >
            <View style={styles.optionContent}>
              <Text
                style={[
                  styles.optionTitle,
                  selectedSessions === '2' && styles.optionTitleActive,
                ]}
              >
                2 sessions
              </Text>
              <Text
                style={[
                  styles.optionSubtitle,
                  selectedSessions === '2' && styles.optionSubtitleActive,
                ]}
              >
                Balanced and sustainable
              </Text>
            </View>
            <View
              style={[
                styles.radioCircle,
                selectedSessions === '2' && styles.radioCircleActive,
              ]}
            >
              {selectedSessions === '2' && <Text style={styles.checkmark}>✓</Text>}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionCard,
              selectedSessions === '3' && styles.optionCardActive,
            ]}
            onPress={() => setSelectedSessions('3')}
          >
            <View style={styles.optionContent}>
              <Text style={[styles.optionTitle, selectedSessions === '3' && styles.optionTitleActive]}>3 sessions</Text>
              <Text style={[styles.optionSubtitle, selectedSessions === '3' && styles.optionSubtitleActive]}>Intensive review schedule</Text>
            </View>
            <View
              style={[
                styles.radioCircle,
                selectedSessions === '3' && styles.radioCircleActive,
              ]}
            >
              {selectedSessions === '3' && <Text style={styles.checkmark}>✓</Text>}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionCard,
              selectedSessions === 'custom' && styles.optionCardActive,
            ]}
            onPress={() => setSelectedSessions('custom')}
          >
            <View style={styles.optionContent}>
              <Text style={[styles.optionTitle, selectedSessions === 'custom' && styles.optionTitleActive]}>Custom</Text>
              <Text style={[styles.optionSubtitle, selectedSessions === 'custom' && styles.optionSubtitleActive]}>Set your own session count</Text>
            </View>
            <View
              style={[
                styles.radioCircle,
                selectedSessions === 'custom' && styles.radioCircleActive,
              ]}
            >
              {selectedSessions === 'custom' && <Text style={styles.checkmark}>✓</Text>}
            </View>
          </TouchableOpacity>

          {selectedSessions === 'custom' && (
            <View style={styles.customInputContainer}>
              <TextInput
                style={[styles.customInput, !customIsValid && styles.customInputError]}
                value={customSessions}
                onChangeText={(value) => setCustomSessions(value.replace(/[^0-9]/g, ''))}
                keyboardType="number-pad"
                returnKeyType="done"
                placeholder="Enter sessions/day (1-10)"
                placeholderTextColor="#9ca3af"
                onSubmitEditing={Keyboard.dismiss}
              />
              {!customIsValid && (
                <Text style={styles.customErrorText}>Please enter a number from 1 to 10.</Text>
              )}
            </View>
          )}
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoText}>{getSessionInfo()}</Text>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
      </TouchableWithoutFeedback>

      {/* Bottom Section */}
      <View style={[styles.bottomSection, { paddingBottom: Math.max(insets.bottom + 12, 20) }]}>
        <TouchableOpacity
          style={[styles.continueButton, !customIsValid && styles.continueButtonDisabled]}
          onPress={handleContinue}
          disabled={!customIsValid}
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
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0a0a0a',
    textAlign: 'center',
    marginBottom: 8,
  },
  titleSection: {
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0a0a0a',
    lineHeight: 32,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#525252',
    lineHeight: 22,
  },
  optionsContainer: {
    paddingHorizontal: 20,
    gap: 12,
  },
  customInputContainer: {
    marginTop: -2,
    marginBottom: 4,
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
  optionCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#e5e5e5',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  optionCardActive: {
    backgroundColor: '#10b981',
    borderColor: '#099',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
  },
  optionCardInactive: {
    backgroundColor: '#FFFFFF',
  },
  optionContent: {
    flex: 1,
    gap: 4,
  },
  optionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#171717',
  },
  optionTitleActive: {
    color: '#FFFFFF',
  },
  optionSubtitle: {
    fontSize: 14,
    color: '#525252',
  },
  optionSubtitleActive: {
    color: 'rgba(255, 255, 255, 0.9)',
  },
  radioCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#d4d4d4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircleActive: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
  },
  radioCircleSelected: {
    borderColor: '#099',
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#099',
  },
  checkmark: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#099',
  },
  infoCard: {
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: '#faf5ff',
    borderWidth: 1,
    borderColor: '#e9d4ff',
    borderRadius: 16,
    padding: 17,
  },
  infoText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#404040',
    lineHeight: 22,
    textAlign: 'center',
  },
  bottomSection: {
    paddingHorizontal: 20,
    paddingTop: 17,
    paddingBottom: 8,
  },
  continueButton: {
    backgroundColor: '#000000',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: '#d4d4d4',
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});
