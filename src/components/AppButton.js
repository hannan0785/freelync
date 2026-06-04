import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../styles/theme';

export default function AppButton({ title, onPress, variant = 'primary', disabled = false, style }) {
  const isOutline = variant === 'outline';
  const isGhost = variant === 'ghost';

  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      style={[
        styles.button,
        isOutline && styles.outline,
        isGhost && styles.ghost,
        disabled && styles.disabled,
        style
      ]}
    >
      <Text style={[styles.text, (isOutline || isGhost) && styles.outlineText, disabled && styles.disabledText]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    justifyContent: 'center'
  },
  outline: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.primary
  },
  ghost: {
    backgroundColor: 'transparent'
  },
  disabled: {
    backgroundColor: COLORS.border,
    borderColor: COLORS.border
  },
  text: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 15
  },
  outlineText: {
    color: COLORS.primary
  },
  disabledText: {
    color: COLORS.muted
  }
});
