import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert, Pressable } from 'react-native';
import Screen from '../components/Screen';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import { COLORS, SIZES } from '../styles/theme';

export default function PostJobScreen({ categories, onSubmit, navigate }) {
  const [title, setTitle] = useState('Build Freelance App Profile Screen');
  const [budget, setBudget] = useState('60');
  const [deadline, setDeadline] = useState('4 Days');
  const [description, setDescription] = useState('Need a clean mobile profile screen with avatar, rating, portfolio, reviews and role-based action buttons.');
  const [category, setCategory] = useState('Dev');

  const submit = () => {
    if (!title || !budget || !deadline || !description || !category) {
      Alert.alert('Missing fields', 'All job fields are required.');
      return;
    }
    if (description.length < 50) {
      Alert.alert('Description too short', 'Description should be at least 50 characters.');
      return;
    }
    const newJob = onSubmit({ title, budget: Number(budget), deadline, description, category });
    Alert.alert('Job Posted', 'Your job is now published and searchable.');
    navigate('JobDetails', { jobId: newJob.id });
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Header title="Post a Job" subtitle="Create a new client job" onBack={() => navigate('Jobs')} />
        <Text style={styles.label}>Job Title</Text>
        <AppInput value={title} onChangeText={setTitle} placeholder="Job title" />
        <Text style={styles.label}>Budget ($)</Text>
        <AppInput value={budget} onChangeText={setBudget} placeholder="Budget" keyboardType="numeric" />
        <Text style={styles.label}>Deadline</Text>
        <AppInput value={deadline} onChangeText={setDeadline} placeholder="Example: 3 Days" />
        <Text style={styles.label}>Category</Text>
        <View style={styles.categoryWrap}>
          {categories.map(item => (
            <Pressable key={item} onPress={() => setCategory(item)} style={[styles.category, category === item && styles.selectedCategory]}>
              <Text style={[styles.categoryText, category === item && styles.selectedCategoryText]}>{item}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.label}>Description</Text>
        <AppInput value={description} onChangeText={setDescription} placeholder="Explain the work" multiline />
        <AppButton title="Post Job" onPress={submit} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: SIZES.screenPadding,
    paddingBottom: 28
  },
  label: {
    color: COLORS.text,
    fontWeight: '800',
    marginBottom: 6
  },
  categoryWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 14
  },
  category: {
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card
  },
  selectedCategory: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },
  categoryText: {
    color: COLORS.muted,
    fontWeight: '800'
  },
  selectedCategoryText: {
    color: '#fff'
  }
});
