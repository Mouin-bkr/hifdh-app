import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AuthGatewayScreen() {
  const navigation = useNavigation<any>();
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.contentContainer}>
        {/* Logo/Icon */}
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <View style={styles.logoInner} />
          </View>
        </View>

        {/* Text Content */}
        <View style={styles.textContent}>
          <Text style={styles.heading}>Ready to begin?</Text>
          <Text style={styles.subtitle}>
            Create an account to save your plans across devices
          </Text>

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.signUpButton} onPress={() => navigation.navigate('SignUp')}>
              <Text style={styles.signUpButtonText}>Sign Up</Text>
              <Text style={styles.buttonIcon}>→</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.loginButton} onPress={() => navigation.navigate('LogIn')}>
              <Text style={styles.loginButtonText}>Log In</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Guest Link */}
        <TouchableOpacity style={styles.guestLink} onPress={() => navigation.navigate('MainTabs')}>
          <Text style={styles.guestLinkText}>Continue as guest</Text>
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
    paddingTop: 80,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logo: {
    width: 96,
    height: 96,
    borderRadius: 24,
    backgroundColor: '#d0fae5',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  logoInner: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#10b981',
    opacity: 0.2,
  },
  textContent: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 94,
    paddingHorizontal: 16,
  },
  heading: {
    fontSize: 30,
    fontWeight: '700',
    color: '#0a0a0a',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#525252',
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 24,
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
  signUpButton: {
    backgroundColor: '#000',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  signUpButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  buttonIcon: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  loginButton: {
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#d4d4d4',
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#171717',
  },
  guestLink: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  guestLinkText: {
    fontSize: 14,
    fontWeight: '400',
    color: '#737373',
    textDecorationLine: 'underline',
  },
});
