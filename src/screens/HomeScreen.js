import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import Screen from '../components/Screen';
import AppInput from '../components/AppInput';
import JobCard from '../components/JobCard';
import FreelancerCard from '../components/FreelancerCard';
import BottomNav from '../components/BottomNav';
import { COLORS, SIZES } from '../styles/theme';

export default function HomeScreen({ user, jobs, freelancers, categories, navigate, unreadCount }) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredJobs = useMemo(() => {
    const q = query.toLowerCase();
    return jobs.filter(job => {
      const matchesQuery = !q || job.title.toLowerCase().includes(q) || job.description.toLowerCase().includes(q);
      const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
      return matchesQuery && matchesCategory;
    });
  }, [jobs, query, selectedCategory]);

  return (
    <Screen>
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          <View style={styles.heroRow}>
            <View>
              <Text style={styles.greeting}>Hello, {user.name.split(' ')[0]}</Text>
              <Text style={styles.role}>Logged in as {user.role}</Text>
            </View>
            <Pressable onPress={() => navigate('Profile')} style={styles.avatar}>
              <Text style={styles.avatarText}>{user.avatar}</Text>
            </Pressable>
          </View>

          <AppInput value={query} onChangeText={setQuery} placeholder="Search jobs, skills or freelancers" style={styles.search} />

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryRow}>
            {['All', ...categories].map(category => (
              <Pressable key={category} onPress={() => setSelectedCategory(category)} style={[styles.categoryPill, selectedCategory === category && styles.categorySelected]}>
                <Text style={[styles.categoryText, selectedCategory === category && styles.categoryTextSelected]}>{category}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Jobs For You</Text>
            <Pressable onPress={() => navigate('Jobs')}>
              <Text style={styles.link}>See all</Text>
            </Pressable>
          </View>
          {filteredJobs.slice(0, 3).map(job => (
            <JobCard key={job.id} job={job} onPress={() => navigate('JobDetails', { jobId: job.id })} />
          ))}
          {filteredJobs.length === 0 ? <Text style={styles.empty}>No jobs found. Try a different search.</Text> : null}

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Top Freelancers</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {freelancers.map(freelancer => (
              <FreelancerCard key={freelancer.id} freelancer={freelancer} onPress={() => navigate('Profile', { userId: freelancer.id })} />
            ))}
          </ScrollView>
        </ScrollView>
        <BottomNav active="Home" navigate={navigate} unreadCount={unreadCount} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  content: {
    padding: SIZES.screenPadding,
    paddingBottom: 22
  },
  heroRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 18
  },
  greeting: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.text
  },
  role: {
    color: COLORS.muted,
    marginTop: 4,
    textTransform: 'capitalize'
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center'
  },
  avatarText: {
    color: '#fff',
    fontWeight: '900'
  },
  search: {
    marginBottom: 4
  },
  categoryRow: {
    marginVertical: 12
  },
  categoryPill: {
    backgroundColor: COLORS.card,
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: 10
  },
  categorySelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },
  categoryText: {
    color: COLORS.muted,
    fontWeight: '800'
  },
  categoryTextSelected: {
    color: '#fff'
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 12
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '900'
  },
  link: {
    color: COLORS.primary,
    fontWeight: '900'
  },
  empty: {
    color: COLORS.muted,
    textAlign: 'center',
    marginVertical: 22
  }
});
