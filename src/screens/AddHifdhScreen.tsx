import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import AnimatedHeaderProgress from '../shared/components/AnimatedHeaderProgress';
import {
  DivisionType,
  DIVISION_COUNTS,
  DIVISION_LABELS,
} from '../lib/quranDivisions';

interface SelectedDivision {
  divisionType: DivisionType;
  divisionNumber: number;
}

const DIVISION_TYPES: DivisionType[] = ['juz', 'hizb', 'nisf', 'rub'];

export default function AddHifdhScreen() {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  const [activeType, setActiveType] = useState<DivisionType>('juz');
  const [selected, setSelected] = useState<SelectedDivision[]>([]);

  const toggleUnit = (number: number) => {
    const exists = selected.some(
      (s) => s.divisionType === activeType && s.divisionNumber === number,
    );

    if (exists) {
      setSelected((prev) =>
        prev.filter(
          (s) => !(s.divisionType === activeType && s.divisionNumber === number),
        ),
      );
    } else {
      setSelected((prev) => [...prev, { divisionType: activeType, divisionNumber: number }]);
    }
  };

  const isSelected = (number: number) =>
    selected.some((s) => s.divisionType === activeType && s.divisionNumber === number);

  const handleNext = () => {
    navigation.navigate('ProficiencyRating', { divisions: selected });
  };

  const count = DIVISION_COUNTS[activeType];
  const unitNumbers = Array.from({ length: count }, (_, i) => i + 1);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tell us your Hifdh</Text>
        <AnimatedHeaderProgress currentStep={2} totalSteps={7} />
      </View>

      {/* Title */}
      <View style={styles.titleSection}>
        <Text style={styles.title}>Select what you know</Text>
        <Text style={styles.subtitle}>
          Choose a division type, then tap units to select
        </Text>
      </View>

      {/* Division Type Tabs */}
      <View style={styles.tabRow}>
        {DIVISION_TYPES.map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.tab, activeType === type && styles.tabActive]}
            onPress={() => setActiveType(type)}
          >
            <Text style={[styles.tabText, activeType === type && styles.tabTextActive]}>
              {DIVISION_LABELS[type]}
            </Text>
            <Text style={[styles.tabCount, activeType === type && styles.tabCountActive]}>
              {DIVISION_COUNTS[type]}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Unit Grid */}
      <FlatList
        data={unitNumbers}
        keyExtractor={(item) => item.toString()}
        numColumns={5}
        contentContainerStyle={styles.gridContent}
        style={styles.grid}
        renderItem={({ item }) => {
          const sel = isSelected(item);
          return (
            <TouchableOpacity
              style={[styles.unitCell, sel && styles.unitCellSelected]}
              onPress={() => toggleUnit(item)}
              activeOpacity={0.7}
            >
              <Text style={[styles.unitNumber, sel && styles.unitNumberSelected]}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        }}
      />

      {/* Bottom */}
      <View style={[styles.bottomSection, { paddingBottom: Math.max(insets.bottom + 8, 22) }]}>
        <Text style={styles.selectionCount}>
          {selected.length === 0
            ? 'No units selected'
            : `${selected.length} unit${selected.length > 1 ? 's' : ''} selected`}
        </Text>
        <TouchableOpacity
          style={[styles.continueButton, selected.length === 0 && styles.continueButtonDisabled]}
          onPress={handleNext}
          disabled={selected.length === 0}
        >
          <Text
            style={[
              styles.continueButtonText,
              selected.length === 0 && styles.continueButtonTextDisabled,
            ]}
          >
            Continue ({selected.length}) →
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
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
    marginTop: 12,
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0a0a0a',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#737373',
    lineHeight: 22,
  },
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#f5f5f5',
  },
  tabActive: {
    backgroundColor: '#ecfdf5',
    borderColor: '#10b981',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#737373',
  },
  tabTextActive: {
    color: '#065f46',
  },
  tabCount: {
    fontSize: 10,
    color: '#a3a3a3',
    marginTop: 2,
  },
  tabCountActive: {
    color: '#10b981',
  },
  grid: {
    flex: 1,
    paddingHorizontal: 20,
  },
  gridContent: {
    gap: 8,
    paddingBottom: 16,
  },
  unitCell: {
    flex: 1,
    margin: 4,
    aspectRatio: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unitCellSelected: {
    backgroundColor: '#ecfdf5',
    borderColor: '#10b981',
  },
  unitNumber: {
    fontSize: 14,
    fontWeight: '700',
    color: '#525252',
  },
  unitNumberSelected: {
    color: '#065f46',
  },
  bottomSection: {
    borderTopWidth: 1,
    borderTopColor: '#f5f5f5',
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: '#fff',
    gap: 8,
  },
  selectionCount: {
    fontSize: 13,
    color: '#737373',
    textAlign: 'center',
  },
  continueButton: {
    backgroundColor: '#000000',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: '#f5f5f5',
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  continueButtonTextDisabled: {
    color: '#a3a3a3',
  },
});
