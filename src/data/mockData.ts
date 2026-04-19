// ─────────────────────────────────────────────
// Shared Types
// ─────────────────────────────────────────────

export type Proficiency = 'strong' | 'medium' | 'weak';
export type Rating = 'strong' | 'medium' | 'weak';

// ─────────────────────────────────────────────
// Surah Data (for Library screen)
// ─────────────────────────────────────────────

export interface MockSurah {
  number: number;
  name: string;
  arabicName: string;
  verses: number;
  proficiency: Proficiency;
  /** Revision progress 0–100 */
  progress: number;
}

export const MOCK_SURAHS: MockSurah[] = [
  { number: 1,  name: 'Al-Fatihah',   arabicName: 'الفاتحة',  verses: 7,   proficiency: 'strong', progress: 100 },
  { number: 2,  name: 'Al-Baqarah',   arabicName: 'البقرة',   verses: 286, proficiency: 'medium', progress: 62  },
  { number: 3,  name: "Aali 'Imran",  arabicName: 'آل عمران', verses: 200, proficiency: 'strong', progress: 85  },
  { number: 4,  name: 'An-Nisa',      arabicName: 'النساء',   verses: 176, proficiency: 'weak',   progress: 30  },
  { number: 5,  name: "Al-Ma'idah",   arabicName: 'المائدة',  verses: 120, proficiency: 'medium', progress: 50  },
  { number: 6,  name: "Al-An'am",     arabicName: 'الأنعام',  verses: 165, proficiency: 'strong', progress: 90  },
  { number: 7,  name: "Al-A'raf",     arabicName: 'الأعراف',  verses: 206, proficiency: 'weak',   progress: 20  },
  { number: 8,  name: 'Al-Anfal',     arabicName: 'الأنفال',  verses: 75,  proficiency: 'strong', progress: 95  },
  { number: 9,  name: 'At-Tawbah',    arabicName: 'التوبة',   verses: 129, proficiency: 'medium', progress: 45  },
  { number: 10, name: 'Yunus',        arabicName: 'يونس',     verses: 109, proficiency: 'strong', progress: 80  },
];

// ─────────────────────────────────────────────
// Task Data (for Home screen)
// ─────────────────────────────────────────────

export interface MockTask {
  id: string;
  surah: string;
  ayahRange: string;
  /** Expanded state is managed locally in the component */
  isExpanded: boolean;
  selectedRating?: Rating;
  isComplete: boolean;
}

export const MOCK_TASKS: MockTask[] = [
  {
    id: '1',
    surah: 'Al-Baqarah',
    ayahRange: '1-5',
    isExpanded: false,
    selectedRating: undefined,
    isComplete: false,
  },
  {
    id: '2',
    surah: 'Al-Baqarah',
    ayahRange: '6-10',
    isExpanded: false,
    selectedRating: undefined,
    isComplete: false,
  },
  {
    id: '3',
    surah: 'Al-Baqarah',
    ayahRange: '11-16',
    isExpanded: false,
    selectedRating: undefined,
    isComplete: false,
  },
];

// ─────────────────────────────────────────────
// Stats Data (for Stats screen)
// ─────────────────────────────────────────────

export interface BarChartEntry {
  day: string;
  value: number;
}

export interface StreakEntry {
  day: string;
  completed: boolean;
}

export interface ProficiencyBreakdown {
  strong: number;
  medium: number;
  weak: number;
}

export interface MockStats {
  streakDays: number;
  /** Hizb completed out of total plan */
  hibzCompleted: number;
  hibzTotal: number;
  surahsCompleted: number;
  totalHoursLogged: number;
  /** Current day within the active plan (1-based) */
  currentPlanDay: number;
  planDurationDays: number;
  weeklyBarData: BarChartEntry[];
  streakCalendar: StreakEntry[];
  proficiencyBreakdown: ProficiencyBreakdown;
}

export const MOCK_STATS: MockStats = {
  streakDays: 14,
  hibzCompleted: 10,
  hibzTotal: 20,
  surahsCompleted: 10,
  totalHoursLogged: 42,
  currentPlanDay: 14,
  planDurationDays: 21,
  weeklyBarData: [
    { day: 'Mon', value: 2   },
    { day: 'Tue', value: 3   },
    { day: 'Wed', value: 1.5 },
    { day: 'Thu', value: 4   },
    { day: 'Fri', value: 2.5 },
    { day: 'Sat', value: 3.5 },
    { day: 'Sun', value: 3   },
  ],
  streakCalendar: [
    { day: 'M', completed: true  },
    { day: 'T', completed: true  },
    { day: 'W', completed: true  },
    { day: 'T', completed: true  },
    { day: 'F', completed: true  },
    { day: 'S', completed: false },
    { day: 'S', completed: true  },
  ],
  proficiencyBreakdown: {
    strong: 60,
    medium: 25,
    weak: 15,
  },
};
