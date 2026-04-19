import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer, CommonActions } from '@react-navigation/native';
import { getCurrentUser } from '../services/AuthStorage';
import { initDatabase } from '../services/Database';
import { HifzRepository } from '../services/HifzRepository';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { WelcomeScreen, MissionScreen, FeaturesScreen, AuthGatewayScreen } from '../modules/onboarding';
import SignUpScreen from '../screens/SignUpScreen';
import LogInScreen from '../screens/LogInScreen';

import GoalScreen from '../screens/GoalScreen';
import AddHifdhScreen from '../screens/AddHifdhScreen';
import ProficiencyRatingScreen from '../screens/ProficiencyRatingScreen';
import DailySessionsScreen from '../screens/DailySessionsScreen';
import PlanDurationScreen from '../screens/PlanDurationScreen';
import TimeSlotsScreen from '../screens/TimeSlotsScreen';
import GeneratingScreen from '../screens/GeneratingScreen';

import HomeScreen from '../screens/HomeScreen';
import LibraryScreen from '../screens/LibraryScreen';
import StatsScreen from '../screens/StatsScreen';
import ProfileScreen from '../screens/ProfileScreen';

// ─────────────────────────────────────────────
// Param lists
// ─────────────────────────────────────────────

export type OnboardingStackParamList = {
  Welcome: undefined;
  Mission: undefined;
  Features: undefined;
  AuthGateway: undefined;
  SignUp: undefined;
  LogIn: undefined;
};

export type GeneratorStackParamList = {
  Goal: undefined;
  AddHifdh: undefined;
  ProficiencyRating: undefined;
  Sessions: undefined;
  PlanDuration: undefined;
  TimeSlots: undefined;
  Generating: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Library: undefined;
  Stats: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  OnboardingStack: undefined;
  GeneratorStack: undefined;
  MainTabs: undefined;
};

// ─────────────────────────────────────────────
// Stack 1 – Onboarding
// ─────────────────────────────────────────────

const OnboardingStack = createNativeStackNavigator<OnboardingStackParamList>();

function OnboardingNavigator() {
  return (
    <OnboardingStack.Navigator screenOptions={{ headerShown: false }}>
      <OnboardingStack.Screen name="Welcome"     component={WelcomeScreen} />
      <OnboardingStack.Screen name="Mission"     component={MissionScreen} />
      <OnboardingStack.Screen name="Features"    component={FeaturesScreen} />
      <OnboardingStack.Screen name="AuthGateway" component={AuthGatewayScreen} />
      <OnboardingStack.Screen name="SignUp"      component={SignUpScreen} />
      <OnboardingStack.Screen name="LogIn"       component={LogInScreen} />
    </OnboardingStack.Navigator>
  );
}

// ─────────────────────────────────────────────
// Stack 2 – Plan Generator
// ─────────────────────────────────────────────

const GeneratorStack = createNativeStackNavigator<GeneratorStackParamList>();

function GeneratorNavigator() {
  return (
    <GeneratorStack.Navigator screenOptions={{ headerShown: false }}>
      <GeneratorStack.Screen name="Goal"              component={GoalScreen} />
      <GeneratorStack.Screen name="AddHifdh"          component={AddHifdhScreen} />
      <GeneratorStack.Screen name="ProficiencyRating" component={ProficiencyRatingScreen} />
      <GeneratorStack.Screen name="Sessions"          component={DailySessionsScreen} />
      <GeneratorStack.Screen name="PlanDuration"      component={PlanDurationScreen} />
      <GeneratorStack.Screen name="TimeSlots"         component={TimeSlotsScreen} />
      <GeneratorStack.Screen name="Generating"        component={GeneratingScreen} />
    </GeneratorStack.Navigator>
  );
}

// ─────────────────────────────────────────────
// Stack 3 – Main Tab Navigator
// ─────────────────────────────────────────────

const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#10b981',
        tabBarInactiveTintColor: '#9ca3af',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopColor: '#f3f4f6',
          borderTopWidth: 1,
          height: 80,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Library':
              iconName = focused ? 'book' : 'book-outline';
              break;
            case 'Stats':
              iconName = focused ? 'bar-chart' : 'bar-chart-outline';
              break;
            case 'Profile':
              iconName = focused ? 'person' : 'person-outline';
              break;
            default:
              iconName = 'ellipse-outline';
          }

          return <Ionicons name={iconName} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home"    component={HomeScreen} />
      <Tab.Screen name="Library" component={LibraryScreen} />
      <Tab.Screen name="Stats"   component={StatsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// ─────────────────────────────────────────────
// Root Navigator
// ─────────────────────────────────────────────

const RootStack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const [initialRoute, setInitialRoute] = useState<keyof RootStackParamList | null>(null);

  useEffect(() => {
    const determineRoute = async () => {
      const user = await getCurrentUser();
      if (!user) {
        setInitialRoute('OnboardingStack');
        return;
      }
      // User is logged in — check if they have a plan
      try {
        initDatabase();
        const chunks = HifzRepository.getAllChunks();
        setInitialRoute(chunks.length > 0 ? 'MainTabs' : 'GeneratorStack');
      } catch {
        setInitialRoute('GeneratorStack');
      }
    };
    determineRoute();
  }, []);

  if (!initialRoute) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#10b981" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <RootStack.Navigator
        initialRouteName={initialRoute}
        screenOptions={{ headerShown: false, animation: 'fade' }}
      >
        <RootStack.Screen name="OnboardingStack" component={OnboardingNavigator} />
        <RootStack.Screen name="GeneratorStack"  component={GeneratorNavigator} />
        <RootStack.Screen name="MainTabs"        component={MainTabNavigator} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

// ─────────────────────────────────────────────
// Navigation helpers  (import in screens)
// ─────────────────────────────────────────────

/**
 * Call from SignUp / LogIn to jump into the plan generator.
 * Clears the entire back stack so the user cannot go back to onboarding.
 */
export const resetToGenerator = (navigation: any) => {
  navigation.dispatch(
    CommonActions.reset({ index: 0, routes: [{ name: 'GeneratorStack' }] })
  );
};

/**
 * Call from the Generating screen once the plan is ready.
 * Clears the entire back stack so the user cannot go back to the generator.
 */
export const resetToMain = (navigation: any) => {
  navigation.dispatch(
    CommonActions.reset({ index: 0, routes: [{ name: 'MainTabs' }] })
  );
};
export default AppNavigator;
