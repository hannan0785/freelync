import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Screen from '../components/Screen';
import AppButton from '../components/AppButton';
import { COLORS, SIZES } from '../styles/theme';

export default function SplashScreen({ navigate }) {
  return (
    <Screen>
      <View style={styles.container}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>FW</Text>
        </View>
        <Text style={styles.title}>FreeWork Marketplace</Text>
        <Text style={styles.tagline}>Hire Freelancers or Find Freelance Work</Text>
        <View style={styles.actions}>
          <AppButton title="Sign Up" onPress={() => navigate('SignUp')} />
          <AppButton title="Login" variant="outline" onPress={() => navigate('Login')} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: SIZES.screenPadding
  },
  logo: {
    width: 110,
    height: 110,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24
  },
  logoText: {
    color: '#fff',
    fontSize: 38,
    fontWeight: '900'
  },
  title: {
    fontSize: 30,
    lineHeight: 36,
    textAlign: 'center',
    fontWeight: '900',
    color: COLORS.text
  },
  tagline: {
    textAlign: 'center',
    color: COLORS.muted,
    marginTop: 12,
    marginBottom: 38,
    fontSize: 16
  },
  actions: {
    gap: 12
  }
});
