import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import Screen from '../components/Screen';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import { COLORS, SIZES } from '../styles/theme';

export default function LoginScreen({ navigate, loginAs }) {
  const [email, setEmail] = useState('hannan@example.com');
  const [password, setPassword] = useState('Password1');

  const submit = role => {
    if (!email || !password) {
      Alert.alert('Missing fields', 'Please enter email and password.');
      return;
    }
    loginAs(role);
  };

  return (
    <Screen>
      <View style={styles.container}>
        <Header title="Login" subtitle="Welcome back" onBack={() => navigate('Splash')} />
        <View style={styles.form}>
          <Text style={styles.label}>Email</Text>
          <AppInput value={email} onChangeText={setEmail} placeholder="Email address" keyboardType="email-address" />
          <Text style={styles.label}>Password</Text>
          <AppInput value={password} onChangeText={setPassword} placeholder="Password" secureTextEntry />
          <Text style={styles.forgot}>Forgot Password?</Text>
          <AppButton title="Login as Freelancer" onPress={() => submit('freelancer')} />
          <AppButton title="Login as Client" variant="outline" onPress={() => submit('client')} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SIZES.screenPadding
  },
  form: {
    marginTop: 24,
    gap: 2
  },
  label: {
    color: COLORS.text,
    fontWeight: '800',
    marginBottom: 6
  },
  forgot: {
    color: COLORS.primary,
    fontWeight: '800',
    alignSelf: 'flex-end',
    marginBottom: 18
  }
});
