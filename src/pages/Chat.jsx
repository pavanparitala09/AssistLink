import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import {format} from 'date-fns';

export default function Chat() {
  const navigation = useNavigation();
  const route = useRoute();
  const caregiverId = route.params?.caregiverId;
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const flatListRef = useRef(null);

  useEffect(() => {
    const mockMessages = [
      {
        id: 1,
        sender: 'caregiver',
        text: 'Hello! I received your booking request. I\'m available and ready to assist.',
        timestamp: new Date(Date.now() - 3600000),
      },
      {
        id: 2,
        sender: 'user',
        text: 'Thank you! I need assistance with my exam tomorrow at 10 AM.',
        timestamp: new Date(Date.now() - 3300000),
      },
    ];
    setMessages(mockMessages);
  }, [caregiverId]);

  const handleSend = () => {
    if (!newMessage.trim()) return;

    const message = {
      id: messages.length + 1,
      sender: 'user',
      text: newMessage,
      timestamp: new Date(),
    };

    setMessages([...messages, message]);
    setNewMessage('');
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: prev.length + 2,
          sender: 'caregiver',
          text: 'Thank you for the information. I\'ll prepare accordingly.',
          timestamp: new Date(),
        },
      ]);
    }, 1000);
  };

  if (!caregiverId) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyContainer}>
          <Ionicons name="message-outline" size={64} color="#9CA3AF" />
          <Text style={styles.emptyText}>
            Select a conversation or start a new one
          </Text>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-left" size={24} color="#1F2937" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>Dr. Sarah Johnson</Text>
          <Text style={styles.headerStatus}>Online</Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="call" size={20} color="#2563EB" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="video" size={20} color="#2563EB" />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.messagesList}
        renderItem={({item}) => (
          <View
            style={[
              styles.messageContainer,
              item.sender === 'user' && styles.messageContainerUser,
            ]}>
            <View
              style={[
                styles.messageBubble,
                item.sender === 'user' && styles.messageBubbleUser,
              ]}>
              <Text
                style={[
                  styles.messageText,
                  item.sender === 'user' && styles.messageTextUser,
                ]}>
                {item.text}
              </Text>
              <Text
                style={[
                  styles.messageTime,
                  item.sender === 'user' && styles.messageTimeUser,
                ]}>
                {format(item.timestamp, 'HH:mm')}
              </Text>
            </View>
          </View>
        )}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
      />

      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.inputButton}>
          <Ionicons name="paperclip" size={20} color="#6B7280" />
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          value={newMessage}
          onChangeText={setNewMessage}
          placeholder="Type a message..."
          placeholderTextColor="#9CA3AF"
          multiline
        />
        <TouchableOpacity
          style={[styles.sendButton, !newMessage.trim() && styles.sendButtonDisabled]}
          onPress={handleSend}
          disabled={!newMessage.trim()}>
          <Ionicons name="send" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.emergencyButton}
        onPress={() => navigation.navigate('Emergency')}>
        <Ionicons name="alert-circle" size={20} color="#EF4444" />
        <Text style={styles.emergencyText}>Emergency Alert</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 16,
    textAlign: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  headerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  headerStatus: {
    fontSize: 12,
    color: '#6B7280',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  headerButton: {
    padding: 8,
  },
  messagesList: {
    padding: 16,
    gap: 12,
  },
  messageContainer: {
    alignItems: 'flex-start',
  },
  messageContainerUser: {
    alignItems: 'flex-end',
  },
  messageBubble: {
    maxWidth: '75%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    borderTopLeftRadius: 4,
  },
  messageBubbleUser: {
    backgroundColor: '#2563EB',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 4,
  },
  messageText: {
    fontSize: 16,
    color: '#1F2937',
    marginBottom: 4,
  },
  messageTextUser: {
    color: '#FFFFFF',
  },
  messageTime: {
    fontSize: 12,
    color: '#6B7280',
  },
  messageTimeUser: {
    color: '#DBEAFE',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  inputButton: {
    padding: 8,
  },
  input: {
    flex: 1,
    maxHeight: 100,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    fontSize: 16,
    color: '#1F2937',
  },
  sendButton: {
    backgroundColor: '#2563EB',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  emergencyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    backgroundColor: '#FEE2E2',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    gap: 8,
  },
  emergencyText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#EF4444',
  },
});
