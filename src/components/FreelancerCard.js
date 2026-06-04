import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { COLORS, SIZES, shadow } from '../styles/theme';

export default function FreelancerCard({ freelancer, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{freelancer.avatar}</Text>
      </View>
      <Text numberOfLines={1} style={styles.name}>{freelancer.name}</Text>
      <Text numberOfLines={1} style={styles.title}>{freelancer.title}</Text>
      <Text style={styles.rating}>★ {freelancer.avgRating} • {freelancer.completedJobs} jobs</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 150,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: 14,
    marginRight: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...shadow
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.lightBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10
  },
  avatarText: {
    color: COLORS.primary,
    fontWeight: '900',
    fontSize: 18
  },
  name: {
    fontWeight: '900',
    color: COLORS.text,
    marginBottom: 3
  },
  title: {
    color: COLORS.muted,
    fontSize: 12,
    marginBottom: 8
  },
  rating: {
    color: COLORS.secondary,
    fontWeight: '800',
    fontSize: 12
  }
});
