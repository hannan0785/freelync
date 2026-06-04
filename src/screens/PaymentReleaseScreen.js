import React from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import Screen from '../components/Screen';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import { COLORS, SIZES, shadow } from '../styles/theme';

export default function PaymentReleaseScreen({ job, onReleasePayment, navigate }) {
  const release = () => {
    onReleasePayment(job.id);
    Alert.alert('Payment Released', 'Payment has been released from demo escrow.');
    navigate('Rating', { jobId: job.id });
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Header title="Release Payment" subtitle="Escrow-style demo flow" onBack={() => navigate('WorkDelivery', { jobId: job.id })} />
        <View style={styles.card}>
          <Text style={styles.title}>{job.title}</Text>
          <Text style={styles.amount}>${job.budget}</Text>
          <Text style={styles.description}>Approve delivered work and release payment to the freelancer. This is a mock action; no real gateway is connected.</Text>
        </View>
        <AppButton title="Release Payment" onPress={release} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: SIZES.screenPadding,
    paddingBottom: 28
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 26,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 18,
    ...shadow
  },
  title: {
    color: COLORS.text,
    fontSize: 20,
    textAlign: 'center',
    fontWeight: '900',
    marginBottom: 12
  },
  amount: {
    color: COLORS.success,
    fontSize: 46,
    fontWeight: '900',
    marginBottom: 12
  },
  description: {
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 22
  }
});
