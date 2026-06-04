import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import Screen from '../components/Screen';
import Header from '../components/Header';
import AppInput from '../components/AppInput';
import { COLORS, SIZES } from '../styles/theme';

export default function ChatScreen({ user, users, job, messages, onSend, navigate, otherUserId }) {
  const other = users.find(item => item.id === otherUserId) || users.find(item => item.id !== user.id && (item.role === 'client' || item.role === 'freelancer'));
  const [text, setText] = useState('');

  const chatMessages = useMemo(() => {
    return messages.filter(message => {
      const sameJob = job ? message.jobId === job.id : true;
      const betweenUsers = other ? [message.senderId, message.receiverId].includes(user.id) && [message.senderId, message.receiverId].includes(other.id) : true;
      return sameJob && betweenUsers;
    });
  }, [messages, job, user, other]);

  const send = () => {
    if (!text.trim() || !other) return;
    onSend({ receiverId: other.id, jobId: job?.id, content: text.trim() });
    setText('');
  };

  return (
    <Screen>
      <View style={styles.container}>
        <Header title={`Chat with ${other?.name?.split(' ')[0] || 'User'}`} subtitle={job?.title || 'General chat'} onBack={() => navigate('ChatList')} />
        <ScrollView contentContainerStyle={styles.messages} showsVerticalScrollIndicator={false}>
          {chatMessages.map(message => {
            const mine = message.senderId === user.id;
            return (
              <View key={message.id} style={[styles.bubble, mine ? styles.mine : styles.theirs]}>
                <Text style={[styles.messageText, mine && styles.mineText]}>{message.content}</Text>
                <Text style={[styles.time, mine && styles.mineTime]}>{message.createdAt}</Text>
              </View>
            );
          })}
          {chatMessages.length === 0 ? <Text style={styles.empty}>Start the conversation.</Text> : null}
        </ScrollView>
        <View style={styles.inputRow}>
          <AppInput value={text} onChangeText={setText} placeholder="Type a message" style={styles.input} />
          <Pressable onPress={send} style={styles.sendButton}>
            <Text style={styles.sendText}>➤</Text>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SIZES.screenPadding
  },
  messages: {
    paddingVertical: 16,
    flexGrow: 1
  },
  bubble: {
    maxWidth: '82%',
    borderRadius: 22,
    padding: 12,
    marginBottom: 10
  },
  mine: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 5
  },
  theirs: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.card,
    borderBottomLeftRadius: 5,
    borderWidth: 1,
    borderColor: COLORS.border
  },
  messageText: {
    color: COLORS.text,
    lineHeight: 20
  },
  mineText: {
    color: '#fff'
  },
  time: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 6,
    alignSelf: 'flex-end'
  },
  mineTime: {
    color: '#dbeafe'
  },
  inputRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    paddingBottom: 14
  },
  input: {
    flex: 1,
    marginBottom: 0
  },
  sendButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center'
  },
  sendText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 18
  },
  empty: {
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 24
  }
});
