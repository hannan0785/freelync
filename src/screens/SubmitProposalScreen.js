import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import Screen from '../components/Screen';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import { COLORS, SIZES, shadow } from '../styles/theme';

export default function SubmitProposalScreen({ user, job, onSubmit, navigate }) {
  const [bidAmount, setBidAmount] = useState(job ? String(job.budget) : '');
  const [deliveryTime, setDeliveryTime] = useState('3 days');
  const [coverLetter, setCoverLetter] = useState('Hi, I can complete this work with clean quality and regular updates.');

  const submit = () => {
    const bid = Number(bidAmount);
    if (!bid || bid <= 0 || !deliveryTime || !coverLetter) {
      Alert.alert('Invalid proposal', 'Bid must be greater than 0 and all fields are required.');
      return;
    }
    onSubmit({ jobId: job.id, freelancerId: user.id, bidAmount: bid, deliveryTime, coverLetter });
    Alert.alert('Submitted', 'Your proposal has been sent to the client.');
    navigate('JobDetails', { jobId: job.id });
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Header title="Submit Proposal" subtitle="Bid, time and cover letter" onBack={() => navigate('JobDetails', { jobId: job.id })} />
        <View style={styles.jobSummary}>
          <Text style={styles.summaryLabel}>Applying for</Text>
          <Text style={styles.jobTitle}>{job.title}</Text>
          <Text style={styles.summaryMeta}>Budget: ${job.budget} • Deadline: {job.deadline}</Text>
        </View>

        <Text style={styles.label}>Your Bid ($)</Text>
        <AppInput value={bidAmount} onChangeText={setBidAmount} placeholder="Enter bid amount" keyboardType="numeric" />
        <Text style={styles.label}>Delivery Time</Text>
        <AppInput value={deliveryTime} onChangeText={setDeliveryTime} placeholder="Example: 3 days" />
        <Text style={styles.label}>Cover Letter / Description</Text>
        <AppInput value={coverLetter} onChangeText={setCoverLetter} placeholder="Write your proposal" multiline />
        <AppButton title="Apply Now" onPress={submit} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: SIZES.screenPadding,
    paddingBottom: 28
  },
  jobSummary: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 18,
    ...shadow
  },
  summaryLabel: {
    color: COLORS.muted,
    fontWeight: '800',
    marginBottom: 6
  },
  jobTitle: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: '900',
    marginBottom: 6
  },
  summaryMeta: {
    color: COLORS.primary,
    fontWeight: '800'
  },
  label: {
    color: COLORS.text,
    fontWeight: '800',
    marginBottom: 6
  }
});
