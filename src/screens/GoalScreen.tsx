import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AnimatedHeaderProgress from '../shared/components/AnimatedHeaderProgress';

export default function GoalScreen() {
  const navigation = useNavigation<any>();
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Let's understand your goal</Text>
          <AnimatedHeaderProgress currentStep={1} totalSteps={7} />
        </View>

        {/* Main Heading */}
        <View style={styles.headingContainer}>
          <Text style={styles.mainHeading}>What do you want</Text>
          <Text style={styles.mainHeading}>to focus on?</Text>
          <Text style={styles.subtitle}>
            We'll create a revision plan for your existing Hifdh
          </Text>
        </View>

        {/* Goal Options */}
        <View style={styles.optionsContainer}>
          {/* Revise Option - Active */}
          <TouchableOpacity 
            style={styles.reviseCard}
            onPress={() => navigation.navigate('AddHifdh')}
          >
            <View style={styles.reviseIconContainer}>
              <Text style={styles.reviseIcon}>🔄</Text>
            </View>
            <View style={styles.reviseContent}>
              <View style={styles.reviseHeader}>
                <Text style={styles.reviseTitle}>Revise</Text>
                <View style={styles.recommendedBadge}>
                  <Text style={styles.recommendedText}>Recommended</Text>
                </View>
              </View>
              <Text style={styles.reviseDescription}>
                Strengthen what you already know through smart spaced repetition
              </Text>
            </View>
            <View style={styles.checkmarkContainer}>
              <Text style={styles.checkmark}>✓</Text>
            </View>
          </TouchableOpacity>

          {/* Memorize New Option - Disabled */}
          <View style={styles.memorizeCard}>
            <View style={styles.memorizeIconContainer}>
              <Text style={styles.memorizeIcon}>📖</Text>
            </View>
            <View style={styles.memorizeContent}>
              <View style={styles.memorizeHeader}>
                <Text style={styles.memorizeTitle}>Memorize New</Text>
                <View style={styles.comingSoonBadge}>
                  <Text style={styles.comingSoonText}>Coming Soon</Text>
                </View>
              </View>
              <Text style={styles.memorizeDescription}>
                Add fresh material to your memorization journey
              </Text>
            </View>
          </View>
        </View>

        {/* Continue Button */}
        <TouchableOpacity 
          style={styles.continueButton}
          onPress={() => navigation.navigate('AddHifdh')}
        >
          <Text style={styles.continueButtonText}>Continue →</Text>
        </TouchableOpacity>
      </ScrollView>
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
    marginBottom: 32,
  },
  mainHeading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#0a0a0a',
    textAlign: 'center',
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 16,
    color: '#525252',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 26,
  },
  optionsContainer: {
    flex: 1,
    gap: 16,
    justifyContent: 'center',
  },
  reviseCard: {
    flexDirection: 'row',
    backgroundColor: '#10b981',
    borderRadius: 16,
    padding: 26,
    borderWidth: 2,
    borderColor: '#10b981',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  reviseIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  reviseIcon: {
    fontSize: 32,
  },
  reviseContent: {
    flex: 1,
    gap: 8,
  },
  reviseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  reviseTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  recommendedBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  recommendedText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fff',
  },
  reviseDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 22.75,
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
  memorizeCard: {
    flexDirection: 'row',
    backgroundColor: '#fafafa',
    borderRadius: 16,
    padding: 26,
    borderWidth: 2,
    borderColor: '#e5e5e5',
    opacity: 0.6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  memorizeIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#e5e5e5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  memorizeIcon: {
    fontSize: 32,
  },
  memorizeContent: {
    flex: 1,
    gap: 8,
  },
  memorizeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  memorizeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#a1a1a1',
  },
  comingSoonBadge: {
    backgroundColor: '#d4d4d4',
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  comingSoonText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#525252',
  },
  memorizeDescription: {
    fontSize: 14,
    color: '#737373',
    lineHeight: 22.75,
  },
  continueButton: {
    backgroundColor: '#000',
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 20,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});
