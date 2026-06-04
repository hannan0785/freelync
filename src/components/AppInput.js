import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../styles/theme';

export default function AppInput({ value, onChangeText, placeholder, multiline = false, keyboardType = 'default', secureTextEntry = false, style }) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={COLORS.muted}
      multiline={multiline}
      keyboardType={keyboardType}
      secureTextEntry={secureTextEntry}
      style={[styles.input, multiline && styles.multiline, style]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: SIZES.radius,
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontSize: 15,
    color: COLORS.text,
    marginBottom: 12
  },
  multiline: {
    minHeight: 110,
    textAlignVertical: 'top'
  }
});
