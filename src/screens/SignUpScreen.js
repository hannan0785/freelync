import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import Screen from '../components/Screen';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import { COLORS, SIZES } from '../styles/theme';

export default function SignUpScreen({ navigate, setDraftUser }) {
  const [name, setName] = useState('Muhammad Hannan Rafique');
  const [email, setEmail] = useState('hannan@example.com');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('Password1');

  const submit = () => {
    if (!name || !email || !password) {
      Alert.alert('Missing fields', 'Name, email and password are required.');
      return;
    }
    if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
      Alert.alert('Weak password', 'Password must have 8 characters, 1 uppercase letter and 1 number.');
      return;
    }
    setDraftUser({ name, email, phone });
    navigate('RoleSelection');
  };

  return (
    <Screen>
      <View style={styles.container}>
        <Header title="Create Account" subtitle="Start your freelance journey" onBack={() => navigate('Splash')} />
        <View style={styles.form}>
          <Text style={styles.label}>Full Name</Text>
          <AppInput value={name} onChangeText={setName} placeholder="Full name" />
          <Text style={styles.label}>Email</Text>
          <AppInput value={email} onChangeText={setEmail} placeholder="Email address" keyboardType="email-address" />
          <Text style={styles.label}>Phone optional</Text>
          <AppInput value={phone} onChangeText={setPhone} placeholder="Phone number" keyboardType="phone-pad" />
          <Text style={styles.label}>Password</Text>
          <AppInput value={password} onChangeText={setPassword} placeholder="Password" secureTextEntry />
          <AppButton title="Continue" onPress={submit} />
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
    marginTop: 18
  },
  label: {
    color: COLORS.text,
    fontWeight: '800',
    marginBottom: 6
  }
});
