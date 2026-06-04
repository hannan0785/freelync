import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { COLORS, SIZES, shadow } from '../styles/theme';

export default function JobCard({ job, onPress, compact = false }) {
  const statusColor = job.status === 'open' ? COLORS.success : job.status === 'in_progress' ? COLORS.warning : COLORS.muted;
  return (
    <Pressable onPress={onPress} style={[styles.card, compact && styles.compact]}>
      <View style={styles.topRow}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>{job.category.slice(0, 1)}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.title}>{job.title}</Text>
          <Text style={styles.meta}>{job.category} • Deadline: {job.deadline}</Text>
        </View>
      </View>
      <Text numberOfLines={compact ? 1 : 2} style={styles.description}>{job.description}</Text>
      <View style={styles.bottomRow}>
        <Text style={styles.budget}>${job.budget}</Text>
        <Text style={[styles.status, { color: statusColor }]}>{job.status.replace('_', ' ')}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...shadow
  },
  compact: {
    padding: 13
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: COLORS.lightBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  icon: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.primary
  },
  info: {
    flex: 1
  },
  title: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.text
  },
  meta: {
    color: COLORS.muted,
    marginTop: 4,
    fontSize: 12
  },
  description: {
    color: COLORS.muted,
    lineHeight: 20,
    marginBottom: 12
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  budget: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900'
  },
  status: {
    textTransform: 'capitalize',
    fontWeight: '900'
  }
});
