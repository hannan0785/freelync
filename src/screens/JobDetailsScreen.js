import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Screen from '../components/Screen';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import { COLORS, SIZES, shadow } from '../styles/theme';

export default function JobDetailsScreen({ user, job, proposals, navigate }) {
  if (!job) {
    return (
      <Screen>
        <View style={styles.container}>
          <Header title="Job not found" onBack={() => navigate('Jobs')} />
        </View>
      </Screen>
    );
  }

  const isOwner = user.id === job.clientId;
  const existingProposal = proposals.find(item => item.jobId === job.id && item.freelancerId === user.id);

  return (
    <Screen>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Header title="Job Details" subtitle={job.category} onBack={() => navigate('Home')} rightText="⋮" />
          <View style={styles.card}>
            <Text style={styles.title}>{job.title}</Text>
            <View style={styles.metaRow}>
              <Info label="Budget" value={`$${job.budget}`} />
              <Info label="Deadline" value={job.deadline} />
              <Info label="Status" value={job.status.replace('_', ' ')} />
            </View>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{job.description}</Text>
          </View>
        </ScrollView>
        <View style={styles.sticky}>
          {isOwner ? (
            <>
              <AppButton title="View Proposals" onPress={() => navigate('ReviewProposals', { jobId: job.id })} />
              <AppButton title="Open Chat" variant="outline" onPress={() => navigate('Chat', { jobId: job.id })} />
            </>
          ) : existingProposal ? (
            <>
              <AppButton title="Proposal Submitted" disabled />
              <AppButton title="Open Chat" variant="outline" onPress={() => navigate('Chat', { jobId: job.id })} />
            </>
          ) : (
            <AppButton title="Apply Now" onPress={() => navigate('SubmitProposal', { jobId: job.id })} disabled={job.status !== 'open'} />
          )}
        </View>
      </View>
    </Screen>
  );
}

function Info({ label, value }) {
  return (
    <View style={styles.infoBox}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    padding: SIZES.screenPadding,
    paddingBottom: 120
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...shadow
  },
  title: {
    color: COLORS.text,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '900',
    marginBottom: 18
  },
  metaRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 22
  },
  infoBox: {
    flex: 1,
    backgroundColor: COLORS.background,
    borderRadius: 16,
    padding: 12
  },
  infoLabel: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '800'
  },
  infoValue: {
    color: COLORS.text,
    marginTop: 5,
    fontWeight: '900',
    textTransform: 'capitalize'
  },
  sectionTitle: {
    fontSize: 18,
    color: COLORS.text,
    fontWeight: '900',
    marginBottom: 8
  },
  description: {
    color: COLORS.muted,
    lineHeight: 23,
    fontSize: 15
  },
  sticky: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 16,
    backgroundColor: COLORS.background,
    gap: 10
  }
});
