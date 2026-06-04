import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Screen from '../components/Screen';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import JobCard from '../components/JobCard';
import AppButton from '../components/AppButton';
import { COLORS, SIZES } from '../styles/theme';

export default function JobsScreen({ user, jobs, navigate, unreadCount }) {
  const visibleJobs = user.role === 'client' ? jobs.filter(job => job.clientId === user.id) : jobs.filter(job => job.status === 'open');

  return (
    <Screen>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Header title={user.role === 'client' ? 'My Jobs' : 'Open Jobs'} subtitle="Job listings and status" />
          {user.role === 'client' ? (
            <AppButton title="Post a New Job" onPress={() => navigate('PostJob')} style={styles.postButton} />
          ) : null}
          {visibleJobs.map(job => (
            <JobCard key={job.id} job={job} onPress={() => navigate('JobDetails', { jobId: job.id })} />
          ))}
          {visibleJobs.length === 0 ? <Text style={styles.empty}>No jobs available yet.</Text> : null}
        </ScrollView>
        <BottomNav active="Jobs" navigate={navigate} unreadCount={unreadCount} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    padding: SIZES.screenPadding,
    paddingBottom: 22
  },
  postButton: {
    marginBottom: 16
  },
  empty: {
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 32
  }
});
