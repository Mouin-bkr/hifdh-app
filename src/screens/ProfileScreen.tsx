import React, { useEffect, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppPreferences } from "../context/AppPreferencesContext";
import { useAuth } from "../context/AuthContext";
import { useSync } from "../context/SyncContext";
import { CommonActions } from "@react-navigation/native";

interface ProfileScreenProps {
  navigation: any;
}

export default function ProfileScreen({ navigation }: ProfileScreenProps) {
  const { language, setLanguage } = useAppPreferences();
  const { email, logout } = useAuth();
  const { isOnline, isSyncing, lastSyncAt, syncNow } = useSync();
  const [darkMode, setDarkMode] = useState(false);

  const displayName = email ?? "Guest User";
  const avatarInitial = displayName.charAt(0).toUpperCase() || "G";

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  const handleLogout = async () => {
    await logout();
    navigation.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name: "OnboardingStack" }] }),
    );
  };

  const lastSyncLabel = lastSyncAt
    ? new Date(lastSyncAt).toLocaleTimeString()
    : "Never";

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileHeader}>
            {/* Avatar */}
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{avatarInitial}</Text>
              </View>
            </View>

            {/* Name & Level */}
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{displayName}</Text>
              <Text style={styles.profileLevel}>Hifz Student Lv. 3</Text>
            </View>
          </View>

          {/* Stat Chips */}
          <View style={styles.statChips}>
            <View style={styles.statChip}>
              <Text style={styles.statChipValue}>21</Text>
              <Text style={styles.statChipLabel}>Active Plan</Text>
              <Text style={styles.statChipSubtitle}>days</Text>
            </View>

            <View style={styles.statChip}>
              <Text style={styles.statChipValue}>14</Text>
              <Text style={styles.statChipLabel}>Streak</Text>
              <Text style={styles.statChipSubtitle}>days</Text>
            </View>

            <View style={styles.statChip}>
              <Text style={styles.statChipValue}>16</Text>
              <Text style={styles.statChipLabel}>Surahs</Text>
              <Text style={styles.statChipSubtitle}>completed</Text>
            </View>
          </View>
        </View>

        {/* Settings Card */}
        <View style={styles.settingsCard}>
          <Text style={styles.settingsTitle}>Settings</Text>

          {/* Language Setting */}
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View
                style={[
                  styles.settingIconContainer,
                  { backgroundColor: "#f3e8ff" },
                ]}
              >
                <Text style={styles.settingIcon}>🌐</Text>
              </View>
              <View>
                <Text style={styles.settingLabel}>Language</Text>
                <Text style={styles.settingSubtitle}>
                  {language === "en" ? "English" : "العربية"}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.languageToggle}
              onPress={toggleLanguage}
            >
              <View
                style={[
                  styles.languageOption,
                  language === "en" && styles.languageOptionActive,
                ]}
              >
                <Text
                  style={[
                    styles.languageOptionText,
                    language === "en" && styles.languageOptionTextActive,
                  ]}
                >
                  EN
                </Text>
              </View>
              <View
                style={[
                  styles.languageOption,
                  language === "ar" && styles.languageOptionActive,
                ]}
              >
                <Text
                  style={[
                    styles.languageOptionText,
                    language === "ar" && styles.languageOptionTextActive,
                  ]}
                >
                  AR
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Dark Mode Setting */}
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View
                style={[
                  styles.settingIconContainer,
                  { backgroundColor: "#fef3c7" },
                ]}
              >
                <Text style={styles.settingIcon}>🌙</Text>
              </View>
              <View>
                <Text style={styles.settingLabel}>Dark Mode</Text>
                <Text style={styles.settingSubtitle}>
                  {darkMode ? "Enabled" : "Disabled"}
                </Text>
              </View>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: "#d1d5db", true: "#10b981" }}
              thumbColor="#ffffff"
            />
          </View>

          {/* Notifications Setting */}
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View
                style={[
                  styles.settingIconContainer,
                  { backgroundColor: "#dbeafe" },
                ]}
              >
                <Text style={styles.settingIcon}>🔔</Text>
              </View>
              <View>
                <Text style={styles.settingLabel}>Notifications</Text>
                <Text style={styles.settingSubtitle}>Daily reminders</Text>
              </View>
            </View>
            <Text style={styles.settingChevron}>›</Text>
          </View>

          {/* Export Data Setting */}
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View
                style={[
                  styles.settingIconContainer,
                  { backgroundColor: "#fce7f3" },
                ]}
              >
                <Text style={styles.settingIcon}>📥</Text>
              </View>
              <View>
                <Text style={styles.settingLabel}>Export Data</Text>
                <Text style={styles.settingSubtitle}>
                  Download your progress
                </Text>
              </View>
            </View>
            <Text style={styles.settingChevron}>›</Text>
          </TouchableOpacity>

          {/* Support Setting */}
          <TouchableOpacity
            style={styles.settingItem}
          >
            <View style={styles.settingLeft}>
              <View
                style={[
                  styles.settingIconContainer,
                  { backgroundColor: "#d1fae5" },
                ]}
              >
                <Text style={styles.settingIcon}>💬</Text>
              </View>
              <View>
                <Text style={styles.settingLabel}>Support</Text>
                <Text style={styles.settingSubtitle}>Get help & feedback</Text>
              </View>
            </View>
            <Text style={styles.settingChevron}>›</Text>
          </TouchableOpacity>

          {/* Sync */}
          <TouchableOpacity
            style={styles.settingItem}
            onPress={syncNow}
            disabled={isSyncing || !isOnline}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconContainer, { backgroundColor: "#e0f2fe" }]}>
                <Text style={styles.settingIcon}>{isOnline ? "☁️" : "📴"}</Text>
              </View>
              <View>
                <Text style={styles.settingLabel}>
                  {isSyncing ? "Syncing..." : "Sync Now"}
                </Text>
                <Text style={styles.settingSubtitle}>
                  {isOnline ? `Last: ${lastSyncLabel}` : "Offline"}
                </Text>
              </View>
            </View>
            <Text style={styles.settingChevron}>›</Text>
          </TouchableOpacity>

          {/* Log Out */}
          <TouchableOpacity
            style={[styles.settingItem, styles.settingItemLast]}
            onPress={handleLogout}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconContainer, { backgroundColor: "#fee2e2" }]}>
                <Text style={styles.settingIcon}>🚪</Text>
              </View>
              <Text style={[styles.settingLabel, { color: "#dc2626" }]}>Log Out</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* About Section */}
        <View style={styles.aboutSection}>
          <Text style={styles.aboutText}>Hifz Companion v1.0.0</Text>
          <TouchableOpacity>
            <Text style={styles.aboutLink}>Terms & Privacy</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0fdf4",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 64,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: "700",
    color: "#171717",
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  profileCard: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "#f5f5f5",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 24,
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 24,
  },
  avatarContainer: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 6,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#10b981",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 30,
    fontWeight: "700",
    color: "#ffffff",
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#171717",
    marginBottom: 4,
  },
  profileLevel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#10b981",
  },
  statChips: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  statChip: {
    flex: 1,
    backgroundColor: "#f9fafb",
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#f3f4f6",
  },
  statChipValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#10b981",
    marginBottom: 4,
  },
  statChipLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#525252",
    marginBottom: 2,
  },
  statChipSubtitle: {
    fontSize: 9,
    color: "#9ca3af",
  },
  settingsCard: {
    backgroundColor: "#ffffff",
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "#f5f5f5",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 24,
  },
  settingsTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#171717",
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
  },
  settingItemLast: {
    borderBottomWidth: 0,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  settingIcon: {
    fontSize: 20,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#171717",
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 12,
    color: "#9ca3af",
  },
  settingChevron: {
    fontSize: 24,
    color: "#d1d5db",
    fontWeight: "300",
  },
  languageToggle: {
    flexDirection: "row",
    backgroundColor: "#f3f4f6",
    borderRadius: 10,
    padding: 2,
    gap: 2,
  },
  languageOption: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  languageOptionActive: {
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  languageOptionText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9ca3af",
  },
  languageOptionTextActive: {
    color: "#171717",
  },
  aboutSection: {
    alignItems: "center",
    paddingVertical: 16,
    gap: 8,
  },
  aboutText: {
    fontSize: 12,
    color: "#9ca3af",
  },
  aboutLink: {
    fontSize: 12,
    color: "#10b981",
    fontWeight: "600",
  },
});
