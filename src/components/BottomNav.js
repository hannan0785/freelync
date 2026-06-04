import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { COLORS, shadow } from '../styles/theme';

const tabs = [
  { key: 'Home', label: 'Home', icon: '⌂' },
  { key: 'Jobs', label: 'Jobs', icon: '▣' },
  { key: 'ChatList', label: 'Chat', icon: '✉' },
  { key: 'Profile', label: 'Profile', icon: '●' }
];

export default function BottomNav({ active, navigate, unreadCount = 0 }) {
  return (
    <View style={styles.nav}>
      {tabs.map(tab => {
        const selected = active === tab.key || (active === 'Chat' && tab.key === 'ChatList');
        const badge = tab.key === 'ChatList' && unreadCount > 0;
        return (
          <Pressable key={tab.key} onPress={() => navigate(tab.key)} style={styles.item}>
            <View>
              <Text style={[styles.icon, selected && styles.selected]}>{tab.icon}</Text>
              {badge ? <View style={styles.badge}><Text style={styles.badgeText}>{unreadCount}</Text></View> : null}
            </View>
            <Text style={[styles.label, selected && styles.selected]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: 26,
    paddingVertical: 8,
    paddingHorizontal: 8,
    marginHorizontal: 16,
    marginBottom: 12,
    ...shadow
  },
  item: {
    flex: 1,
    alignItems: 'center',
    gap: 3
  },
  icon: {
    fontSize: 20,
    color: COLORS.muted,
    textAlign: 'center'
  },
  label: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '700'
  },
  selected: {
    color: COLORS.primary
  },
  badge: {
    position: 'absolute',
    top: -7,
    right: -12,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.danger,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '900'
  }
});
