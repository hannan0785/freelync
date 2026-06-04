import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Alert } from 'react-native';
import Screen from '../components/Screen';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import { COLORS, SIZES, shadow } from '../styles/theme';

export default function RatingScreen({ job, onRate, navigate }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('Great work and communication.');

  const submit = () => {
    onRate(job.id, rating, comment);
    Alert.alert('Review Submitted', 'Profile average and review list would update from backend in production.');
    navigate('Home');
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Header title="Rate Experience" subtitle={job.title} onBack={() => navigate('Home')} />
        <View style={styles.card}>
          <Text style={styles.title}>How was the project?</Text>
          <View style={styles.stars}>
            {[1, 2, 3, 4, 5].map(star => (
              <Pressable key={star} onPress={() => setRating(star)}>
                <Text style={[styles.star, star <= rating && styles.activeStar]}>★</Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.score}>{rating}/5</Text>
        </View>
        <Text style={styles.label}>Review</Text>
        <AppInput value={comment} onChangeText={setComment} placeholder="Write review" multiline />
        <AppButton title="Submit Review" onPress={submit} />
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
    fontWeight: '900',
    marginBottom: 12
  },
  stars: {
    flexDirection: 'row',
    gap: 6
  },
  star: {
    fontSize: 38,
    color: COLORS.border
  },
  activeStar: {
    color: COLORS.secondary
  },
  score: {
    color: COLORS.muted,
    fontWeight: '800',
    marginTop: 8
  },
  label: {
    color: COLORS.text,
    fontWeight: '800',
    marginBottom: 6
  }
});
