import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Screen from '../components/Screen';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import AppButton from '../components/AppButton';
import { COLORS, SIZES, shadow } from '../styles/theme';

export default function ProfileScreen({ currentUser, profileUser, navigate, unreadCount }) {
  const isOwnProfile = currentUser.id === profileUser.id;
  const isFreelancer = profileUser.role === 'freelancer';

  return (
    <Screen>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Header title={isOwnProfile ? 'My Profile' : 'Profile'} subtitle={isOwnProfile ? 'Edit controls would go here' : profileUser.role} onBack={!isOwnProfile ? () => navigate('Home') : undefined} />
          <View style={styles.card}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{profileUser.avatar}</Text>
            </View>
            <Text style={styles.name}>{profileUser.name}</Text>
            <Text style={styles.title}>{profileUser.title}</Text>
            <Text style={styles.rating}>★★★★★ {profileUser.avgRating} • {profileUser.completedJobs} completed jobs</Text>
            <Text style={styles.bio}>{profileUser.bio}</Text>
            {!isOwnProfile && currentUser.role === 'client' && isFreelancer ? (
              <View style={styles.actions}>
                <AppButton title="Contact / Hire" onPress={() => navigate('Chat', { otherUserId: profileUser.id })} />
                <AppButton title="Post Job" variant="outline" onPress={() => navigate('PostJob')} />
              </View>
            ) : null}
            {isOwnProfile && currentUser.role === 'client' ? (
              <AppButton title="Post Job" onPress={() => navigate('PostJob')} style={styles.singleAction} />
            ) : null}
          </View>

          {isFreelancer ? (
            <>
              <Text style={styles.sectionTitle}>Portfolio</Text>
              {profileUser.portfolio.map(item => (
                <View key={item} style={styles.listItem}>
                  <Text style={styles.listTitle}>{item}</Text>
                  <Text style={styles.listSub}>Image + title + description placeholder</Text>
                </View>
              ))}
              {profileUser.portfolio.length === 0 ? <Text style={styles.empty}>No portfolio items yet.</Text> : null}
            </>
          ) : null}

          <Text style={styles.sectionTitle}>Reviews</Text>
          {profileUser.reviews.map(review => (
            <View key={review.id} style={styles.reviewCard}>
              <Text style={styles.reviewRating}>{'★'.repeat(review.rating)} by {review.by}</Text>
              <Text style={styles.reviewText}>{review.text}</Text>
            </View>
          ))}
          {profileUser.reviews.length === 0 ? <Text style={styles.empty}>No reviews yet.</Text> : null}
        </ScrollView>
        {isOwnProfile ? <BottomNav active="Profile" navigate={navigate} unreadCount={unreadCount} /> : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    padding: SIZES.screenPadding,
    paddingBottom: 24
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 26,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 22,
    ...shadow
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16
  },
  avatarText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 26
  },
  name: {
    color: COLORS.text,
    fontSize: 23,
    fontWeight: '900',
    textAlign: 'center'
  },
  title: {
    color: COLORS.muted,
    marginTop: 4,
    fontWeight: '700'
  },
  rating: {
    color: COLORS.secondary,
    marginTop: 10,
    fontWeight: '900'
  },
  bio: {
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 14
  },
  actions: {
    marginTop: 18,
    alignSelf: 'stretch',
    gap: 10
  },
  singleAction: {
    marginTop: 18,
    alignSelf: 'stretch'
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.text,
    marginBottom: 12
  },
  listItem: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  listTitle: {
    color: COLORS.text,
    fontWeight: '900'
  },
  listSub: {
    color: COLORS.muted,
    marginTop: 4
  },
  reviewCard: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  reviewRating: {
    color: COLORS.secondary,
    fontWeight: '900',
    marginBottom: 5
  },
  reviewText: {
    color: COLORS.muted
  },
  empty: {
    color: COLORS.muted,
    marginBottom: 16
  }
});
