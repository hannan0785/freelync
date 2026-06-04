import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { COLORS } from '../styles/theme';

export default function Header({ title, subtitle, onBack, rightText, onRight }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        {onBack ? (
          <Pressable onPress={onBack} style={styles.iconButton}>
            <Text style={styles.icon}>‹</Text>
          </Pressable>
        ) : (
          <View style={styles.iconButton} />
        )}
        <View style={styles.titleBox}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        {rightText ? (
          <Pressable onPress={onRight} style={styles.rightButton}>
            <Text style={styles.rightText}>{rightText}</Text>
          </Pressable>
        ) : (
          <View style={styles.iconButton} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingTop: 10,
    paddingBottom: 8
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  iconButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center'
  },
  icon: {
    fontSize: 38,
    lineHeight: 38,
    color: COLORS.text
  },
  titleBox: {
    flex: 1,
    alignItems: 'center'
  },
  title: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.text
  },
  subtitle: {
    color: COLORS.muted,
    marginTop: 2,
    fontSize: 12
  },
  rightButton: {
    minWidth: 44,
    alignItems: 'center',
    justifyContent: 'center'
  },
  rightText: {
    color: COLORS.primary,
    fontWeight: '800'
  }
});
