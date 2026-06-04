import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import Screen from '../components/Screen';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import { COLORS, SIZES, shadow } from '../styles/theme';

export default function ChatListScreen({ user, messages, users, jobs, navigate, unreadCount }) {
  const relatedMessages = messages.filter(item => item.senderId === user.id || item.receiverId === user.id);
  const grouped = Object.values(
    relatedMessages.reduce((acc, message) => {
      const otherId = message.senderId === user.id ? message.receiverId : message.senderId;
      const key = `${otherId}_${message.jobId || 'general'}`;
      acc[key] = { ...message, otherId };
      return acc;
    }, {})
  );

  return (
    <Screen>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Header title="Chats" subtitle="Messages with clients and freelancers" />
          {grouped.map(chat => {
            const other = users.find(item => item.id === chat.otherId);
            const job = jobs.find(item => item.id === chat.jobId);
            return (
              <Pressable key={`${chat.otherId}_${chat.jobId}`} onPress={() => navigate('Chat', { jobId: chat.jobId, otherUserId: chat.otherId })} style={styles.chatCard}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{other?.avatar || '?'}</Text>
                </View>
                <View style={styles.chatInfo}>
                  <Text style={styles.name}>{other?.name || 'User'}</Text>
                  <Text style={styles.job}>{job?.title || 'General chat'}</Text>
                  <Text numberOfLines={1} style={styles.preview}>{chat.content}</Text>
                </View>
                {!chat.read && chat.receiverId === user.id ? <View style={styles.unreadDot} /> : null}
              </Pressable>
            );
          })}
          {grouped.length === 0 ? <Text style={styles.empty}>No messages yet.</Text> : null}
        </ScrollView>
        <BottomNav active="ChatList" navigate={navigate} unreadCount={unreadCount} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    padding: SIZES.screenPadding,
    paddingBottom: 22
  },
  chatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 22,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...shadow
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.lightBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12
  },
  avatarText: {
    color: COLORS.primary,
    fontWeight: '900'
  },
  chatInfo: {
    flex: 1
  },
  name: {
    color: COLORS.text,
    fontWeight: '900',
    fontSize: 16
  },
  job: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 12,
    marginTop: 2
  },
  preview: {
    color: COLORS.muted,
    marginTop: 6
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.danger
  },
  empty: {
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 32
  }
});
