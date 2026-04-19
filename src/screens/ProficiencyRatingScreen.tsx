import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import AnimatedHeaderProgress from '../shared/components/AnimatedHeaderProgress';
import { DivisionType, getDivisionLabel } from '../lib/quranDivisions';

type ProficiencyLevel = 'strong' | 'medium' | 'weak' | null;

interface DivisionRating {
  divisionType: DivisionType;
  divisionNumber: number;
  proficiency: ProficiencyLevel;
}

interface RouteParams {
  divisions?: Array<{
    divisionType: DivisionType;
    divisionNumber: number;
  }>;
}

export default function ProficiencyRatingScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const params = (route.params ?? {}) as RouteParams;

  const [ratings, setRatings] = useState<DivisionRating[]>(
    (params.divisions ?? []).map((d) => ({
      divisionType: d.divisionType,
      divisionNumber: d.divisionNumber,
      proficiency: null,
    })),
  );

  const handleRatingChange = (index: number, level: ProficiencyLevel) => {
    setRatings((prev) =>
      prev.map((r, i) => (i === index ? { ...r, proficiency: level } : r)),
    );
  };

  const allRated = ratings.every((r) => r.proficiency !== null);

  const handleContinue = () => {
    if (!allRated) return;

    const divisions = ratings.map((r) => ({
      divisionType: r.divisionType,
      divisionNumber: r.divisionNumber,
      proficiency:
        r.proficiency === 'strong'
          ? 'Strong'
          : r.proficiency === 'medium'
            ? 'Medium'
            : 'Weak',
    }));

    navigation.navigate('Sessions', { divisions });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Rate your knowledge</Text>
          <AnimatedHeaderProgress currentStep={3} totalSteps={7} />
        </View>

        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>How well do you{'\n'}know each?</Text>
          <Text style={styles.subtitle}>Tap to set levels for your revision plan</Text>
        </View>

        {/* Ratings List */}
        <View style={styles.ratingsList}>
          {ratings.map((item, index) => (
            <View key={`${item.divisionType}-${item.divisionNumber}`} style={styles.ratingCard}>
              <View style={styles.divisionInfo}>
                <Text style={styles.divisionLabel}>
                  {getDivisionLabel(item.divisionType, item.divisionNumber)}
                </Text>
              </View>

              <View style={styles.buttonsRow}>
                <TouchableOpacity
                  style={[
                    styles.ratingButton,
                    item.proficiency === 'strong' && styles.strongButtonActive,
                  ]}
                  onPress={() => handleRatingChange(index, 'strong')}
                >
                  <Text
                    style={[
                      styles.ratingButtonText,
                      item.proficiency === 'strong' && styles.ratingButtonTextActive,
                    ]}
                  >
                    💪 Strong
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.ratingButton,
                    item.proficiency === 'medium' && styles.mediumButtonActive,
                  ]}
                  onPress={() => handleRatingChange(index, 'medium')}
                >
                  <Text
                    style={[
                      styles.ratingButtonText,
                      item.proficiency === 'medium' && styles.mediumButtonTextActive,
                    ]}
                  >
                    🤝 Medium
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.ratingButton,
                    item.proficiency === 'weak' && styles.weakButtonActive,
                  ]}
                  onPress={() => handleRatingChange(index, 'weak')}
                >
                  <Text
                    style={[
                      styles.ratingButtonText,
                      item.proficiency === 'weak' && styles.weakButtonTextActive,
                    ]}
                  >
                    😌 Weak
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>

      {/* Bottom Section */}
      <View style={[styles.bottomSection, { paddingBottom: Math.max(insets.bottom + 8, 22) }]}>
        <TouchableOpacity
          style={[styles.continueButton, !allRated && styles.continueButtonDisabled]}
          onPress={handleContinue}
          disabled={!allRated}
        >
          <Text
            style={[
              styles.continueButtonText,
              !allRated && styles.continueButtonTextDisabled,
            ]}
          >
            Continue →
          </Text>
        </TouchableOpacity>
        <Text style={styles.helperText}>Please rate all units to continue</Text>
      </View>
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
  ratingsList: {
    paddingHorizontal: 20,
    gap: 16,
  },
  ratingCard: {
    backgroundColor: '#fafafa',
    borderWidth: 2,
    borderColor: '#e5e5e5',
    borderRadius: 16,
    padding: 18,
    gap: 12,
  },
  divisionInfo: {
    gap: 2,
  },
  divisionLabel: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0a0a0a',
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 6,
  },
  ratingButton: {
    flex: 1,
    backgroundColor: '#fef3c6',
    borderWidth: 2,
    borderColor: '#ffd230',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 64,
  },
  ratingButtonText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#bb4d00',
    textAlign: 'center',
  },
  strongButtonActive: {
    backgroundColor: '#00bc7d',
    borderColor: '#099',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  mediumButtonActive: {
    backgroundColor: '#fe9a00',
    borderColor: '#e17100',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  weakButtonActive: {
    backgroundColor: '#ffedd4',
    borderColor: '#ffb86a',
  },
  ratingButtonTextActive: {
    color: '#FFFFFF',
  },
  mediumButtonTextActive: {
    color: '#FFFFFF',
  },
  weakButtonTextActive: {
    color: '#ca3500',
  },
  bottomSection: {
    borderTopWidth: 1,
    borderTopColor: '#f5f5f5',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  continueButton: {
    backgroundColor: '#000000',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 8,
  },
  continueButtonDisabled: {
    backgroundColor: '#d4d4d4',
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  continueButtonTextDisabled: {
    color: '#737373',
  },
  helperText: {
    fontSize: 12,
    color: '#737373',
    textAlign: 'center',
    marginTop: 2,
  },
});
