import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import Screen from '../components/Screen';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import { COLORS, SIZES, shadow } from '../styles/theme';

export default function WorkDeliveryScreen({ user, job, navigate }) {
  const [note, setNote] = useState('Work completed. Please review and approve when ready.');

  const submitWork = () => {
    Alert.alert('Work Submitted', 'Client has been notified. File upload can be added later with backend storage.');
  };

  const isClient = user.role === 'client';

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Header title="Work Delivery" subtitle={job?.title || 'Project'} onBack={() => navigate('Jobs')} />
        <View style={styles.card}>
          <Text style={styles.title}>{job?.title}</Text>
          <Text style={styles.description}>This demo uses a simple status/note flow because file upload and dispute handling are marked as future scope in the feature plan.</Text>
        </View>
        {isClient ? (
          <>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Delivery Status</Text>
              <Text style={styles.description}>Freelancer marked work as ready for review.</Text>
            </View>
            <AppButton title="Approve & Release Payment" onPress={() => navigate('PaymentRelease', { jobId: job.id })} />
          </>
        ) : (
          <>
            <Text style={styles.label}>Delivery Note</Text>
            <AppInput value={note} onChangeText={setNote} placeholder="Write delivery note" multiline />
            <AppButton title="Submit Work" onPress={submitWork} />
          </>
        )}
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
    borderRadius: 24,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...shadow
  },
  title: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 8
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 8
  },
  description: {
    color: COLORS.muted,
    lineHeight: 21
  },
  label: {
    color: COLORS.text,
    fontWeight: '800',
    marginBottom: 6
  }
});
