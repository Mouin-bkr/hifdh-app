import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MOCK_SURAHS, MockSurah, Proficiency } from '../data/mockData';

type Surah = MockSurah;

interface LibraryScreenProps {
  navigation: any;
}

export default function LibraryScreen({ navigation }: LibraryScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'strong' | 'medium' | 'weak'>('all');

  const filteredSurahs = MOCK_SURAHS.filter(surah => {
    const matchesSearch = 
      surah.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      surah.arabicName.includes(searchQuery);
    
    const matchesFilter = 
      selectedFilter === 'all' || surah.proficiency === selectedFilter;

    return matchesSearch && matchesFilter;
  });

  const getProficiencyColor = (proficiency: Proficiency) => {
    switch (proficiency) {
      case 'strong': return '#10b981';
      case 'medium': return '#f59e0b';
      case 'weak': return '#ef4444';
    }
  };

  const getProficiencyBg = (proficiency: Proficiency) => {
    switch (proficiency) {
      case 'strong': return '#ecfdf5';
      case 'medium': return '#fffbeb';
      case 'weak': return '#fef2f2';
    }
  };

  const renderSurahCard = ({ item }: { item: Surah }) => (
    <TouchableOpacity style={styles.surahCard} activeOpacity={0.7}>
      {/* Number Badge */}
      <View style={styles.surahNumberBadge}>
        <Text style={styles.surahNumberText}>{item.number}</Text>
      </View>

      {/* Surah Info */}
      <View style={styles.surahInfo}>
        <Text style={styles.surahName}>{item.name}</Text>
        <Text style={styles.surahArabicName}>{item.arabicName}</Text>
      </View>

      {/* Proficiency Badge */}
      <View style={[
        styles.proficiencyBadge,
        { backgroundColor: getProficiencyBg(item.proficiency) }
      ]}>
        <Text style={[
          styles.proficiencyText,
          { color: getProficiencyColor(item.proficiency) }
        ]}>
          {item.proficiency.charAt(0).toUpperCase() + item.proficiency.slice(1)}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Library</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search surahs..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#9ca3af"
        />
      </View>

      {/* Filter Tabs */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterTabs}
      >
        <TouchableOpacity
          style={[
            styles.filterTab,
            selectedFilter === 'all' && styles.filterTabActive
          ]}
          onPress={() => setSelectedFilter('all')}
        >
          <Text style={[
            styles.filterTabText,
            selectedFilter === 'all' && styles.filterTabTextActive
          ]}>
            All
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterTab,
            selectedFilter === 'strong' && styles.filterTabActive
          ]}
          onPress={() => setSelectedFilter('strong')}
        >
          <Text style={[
            styles.filterTabText,
            selectedFilter === 'strong' && styles.filterTabTextActive
          ]}>
            Strong 💪
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterTab,
            selectedFilter === 'medium' && styles.filterTabActive
          ]}
          onPress={() => setSelectedFilter('medium')}
        >
          <Text style={[
            styles.filterTabText,
            selectedFilter === 'medium' && styles.filterTabTextActive
          ]}>
            Medium 👍
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterTab,
            selectedFilter === 'weak' && styles.filterTabActive
          ]}
          onPress={() => setSelectedFilter('weak')}
        >
          <Text style={[
            styles.filterTabText,
            selectedFilter === 'weak' && styles.filterTabTextActive
          ]}>
            Weak 📖
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Surah Grid */}
      <FlatList
        data={filteredSurahs}
        renderItem={renderSurahCard}
        keyExtractor={(item) => item.number.toString()}
        numColumns={2}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={styles.gridContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0fdf4',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 64,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: '700',
    color: '#171717',
  },
  searchContainer: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 50,
  },
  searchIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#0a0a0a',
  },
  filterTabs: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 8,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e5e5',
    marginRight: 8,
  },
  filterTabActive: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#525252',
  },
  filterTabTextActive: {
    color: '#ffffff',
  },
  gridContent: {
    paddingHorizontal: 14,
    paddingBottom: 100,
  },
  gridRow: {
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingHorizontal: 6,
  },
  surahCard: {
    flex: 1,
    maxWidth: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#f5f5f5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  surahNumberBadge: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  surahNumberText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ffffff',
  },
  surahInfo: {
    marginBottom: 12,
  },
  surahName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#171717',
    marginBottom: 4,
  },
  surahArabicName: {
    fontSize: 18,
    color: '#525252',
    fontWeight: '400',
  },
  proficiencyBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  proficiencyText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});
