import React from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import Screen from '../components/Screen';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import { COLORS, SIZES, shadow } from '../styles/theme';

export default function ReviewProposalsScreen({ job, proposals, users, onAccept, onDecline, navigate }) {
  const jobProposals = proposals.filter(item => item.jobId === job.id);

  const accept = proposal => {
    onAccept(proposal.id);
    Alert.alert('Proposal Accepted', 'The freelancer has been notified and the job is now in progress.');
  };

  const decline = proposal => {
    onDecline(proposal.id);
    Alert.alert('Proposal Declined', 'The proposal was declined.');
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Header title="Review Proposals" subtitle={job.title} onBack={() => navigate('JobDetails', { jobId: job.id })} />
        {jobProposals.map(proposal => {
          const freelancer = users.find(item => item.id === proposal.freelancerId);
          return (
            <View key={proposal.id} style={styles.card}>
              <View style={styles.topRow}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{freelancer?.avatar || 'F'}</Text>
                </View>
                <View style={styles.freelancerInfo}>
                  <Text style={styles.name}>{freelancer?.name || 'Freelancer'}</Text>
                  <Text style={styles.rating}>★ {freelancer?.avgRating || 4.5} • {freelancer?.title || 'Freelancer'}</Text>
                </View>
                <Text style={styles.status}>{proposal.status}</Text>
              </View>
              <View style={styles.bidRow}>
                <Text style={styles.bid}>Bid: ${proposal.bidAmount}</Text>
                <Text style={styles.time}>Time: {proposal.deliveryTime}</Text>
              </View>
              <Text style={styles.cover}>{proposal.coverLetter}</Text>
              {proposal.status === 'pending' ? (
                <View style={styles.actions}>
                  <AppButton title="Accept" onPress={() => accept(proposal)} style={styles.actionButton} />
                  <AppButton title="Decline" variant="outline" onPress={() => decline(proposal)} style={styles.actionButton} />
                </View>
              ) : null}
              {proposal.status === 'accepted' ? (
                <View style={styles.actions}>
                  <AppButton title="Track Progress" onPress={() => navigate('WorkDelivery', { jobId: job.id })} style={styles.actionButton} />
                  <AppButton title="Chat" variant="outline" onPress={() => navigate('Chat', { jobId: job.id })} style={styles.actionButton} />
                </View>
              ) : null}
            </View>
          );
        })}
        {jobProposals.length === 0 ? <Text style={styles.empty}>No proposals yet.</Text> : null}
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.lightBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  avatarText: {
    color: COLORS.primary,
    fontWeight: '900'
  },
  freelancerInfo: {
    flex: 1
  },
  name: {
    color: COLORS.text,
    fontWeight: '900',
    fontSize: 16
  },
  rating: {
    color: COLORS.secondary,
    marginTop: 3,
    fontWeight: '700',
    fontSize: 12
  },
  status: {
    color: COLORS.primary,
    fontWeight: '900',
    textTransform: 'capitalize'
  },
  bidRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10
  },
  bid: {
    color: COLORS.text,
    fontWeight: '900'
  },
  time: {
    color: COLORS.muted,
    fontWeight: '800'
  },
  cover: {
    color: COLORS.muted,
    lineHeight: 21,
    marginBottom: 14
  },
  actions: {
    flexDirection: 'row',
    gap: 10
  },
  actionButton: {
    flex: 1
  },
  empty: {
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 30
  }
});
