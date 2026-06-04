import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Screen from '../components/Screen';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import { COLORS, SIZES, shadow } from '../styles/theme';

export default function RoleSelectionScreen({ navigate, completeSignup }) {
  const [role, setRole] = useState('freelancer');

  return (
    <Screen>
      <View style={styles.container}>
        <Header title="Choose Role" subtitle="You can demo both roles from login" onBack={() => navigate('SignUp')} />
        <View style={styles.cards}>
          <RoleCard
            selected={role === 'freelancer'}
            title="Freelancer"
            description="Browse jobs, submit proposals, chat, deliver work and receive payment."
            icon="💼"
            onPress={() => setRole('freelancer')}
          />
          <RoleCard
            selected={role === 'client'}
            title="Client"
            description="Post jobs, review proposals, hire freelancers, track progress and release payment."
            icon="🚀"
            onPress={() => setRole('client')}
          />
        </View>
        <AppButton title="Continue" onPress={() => completeSignup(role)} />
      </View>
    </Screen>
  );
}

function RoleCard({ selected, title, description, icon, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.roleCard, selected && styles.selected]}>
      <Text style={styles.emoji}>{icon}</Text>
      <View style={styles.roleText}>
        <Text style={styles.roleTitle}>{title}</Text>
        <Text style={styles.roleDescription}>{description}</Text>
      </View>
      <View style={[styles.radio, selected && styles.radioSelected]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SIZES.screenPadding
  },
  cards: {
    flex: 1,
    justifyContent: 'center',
    gap: 16
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...shadow
  },
  selected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.lightBlue
  },
  emoji: {
    fontSize: 34,
    marginRight: 14
  },
  roleText: {
    flex: 1
  },
  roleTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.text,
    marginBottom: 4
  },
  roleDescription: {
    color: COLORS.muted,
    lineHeight: 19
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.border
  },
  radioSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary
  }
});
