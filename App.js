 import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const messages = [
  { id: '1', name: 'Nami', message: 'Let\'s discuss this over coffee.', time: '10 min', unread: 1, image: 'https://randomuser.me/api/portraits/women/65.jpg', online: true },
  { id: '2', name: 'Vikram', message: 'Got it, will update soon.', time: '22 min', unread: 2, image: 'https://randomuser.me/api/portraits/men/22.jpg', online: true },
  { id: '3', name: 'Pradhi', message: 'Okay, I\'ll be there.', time: '1 hour', unread: 0, image: 'https://randomuser.me/api/portraits/women/45.jpg', online: false },
  { id: '4', name: 'Dhanush', message: 'Meet me at 6.', time: '2 hours', unread: 0, image: 'https://randomuser.me/api/portraits/men/32.jpg', online: false },
  { id: '5', name: 'Sabarinathan', message: 'Working on it!', time: '5 hours', unread: 0, image: 'https://randomuser.me/api/portraits/men/55.jpg', online: true },
  { id: '6', name: 'Praveen', message: 'Need your feedback.', time: '15 min', unread: 1, image: 'https://randomuser.me/api/portraits/men/26.jpg', online: true },
  { id: '7', name: 'Keerthana', message: 'Can we reschedule?', time: '2 hours', unread: 0, image: 'https://randomuser.me/api/portraits/women/82.jpg', online: false },
  { id: '8', name: 'Selvi Rajendran', message: 'Checking in.', time: '30 min', unread: 1, image: 'https://randomuser.me/api/portraits/women/15.jpg', online: true },
  { id: '9', name: 'Karthik Nagarajan', message: 'Looking forward to it!', time: '45 min', unread: 2, image: 'https://randomuser.me/api/portraits/men/74.jpg', online: true },
  { id: '10', name: 'Jayalakshmi Menon', message: 'How is everything?', time: '1 hour', unread: 0, image: 'https://randomuser.me/api/portraits/women/33.jpg', online: false },
  { id: '11', name: 'Sivakumar Nair', message: 'Let\'s collaborate!', time: '1 hour', unread: 0, image: 'https://randomuser.me/api/portraits/men/83.jpg', online: false },
  { id: '12', name: 'Lakshmi Narasimhan', message: 'Can we discuss later?', time: '2 hours', unread: 0, image: 'https://randomuser.me/api/portraits/women/19.jpg', online: false },
  { id: '13', name: 'Vijayakumar Selvan', message: 'Urgent meeting required.', time: '3 hours', unread: 0, image: 'https://randomuser.me/api/portraits/men/60.jpg', online: true },
  { id: '14', name: 'Akshara Subramani', message: 'Happy to help!', time: '4 hours', unread: 1, image: 'https://randomuser.me/api/portraits/women/72.jpg', online: false },
  { id: '15', name: 'Ramakrishnan Thiagarajan', message: 'Let\'s catch up soon!', time: '5 hours', unread: 0, image: 'https://randomuser.me/api/portraits/men/44.jpg', online: true },
];

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  const onlineFriends = messages.filter((item) => item.online);

  const renderOnlineFriend = ({ item }) => (
    <View style={{ alignItems: 'center', marginRight: 15 }}>
      <Image source={{ uri: item.image }} style={styles.onlineAvatar} />
      <Text style={{ fontSize: 12 }}>{item.name.split(' ')[0]}</Text>
    </View>
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.messageItem}
      onPress={() => navigation.navigate('Chat', { name: item.name })}
    >
      <Image source={{ uri: item.image }} style={styles.avatar} />
      <View style={styles.messageContent}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.message}>{item.message}</Text>
      </View>
      <View style={styles.meta}>
        <Text style={styles.time}>{item.time}</Text>
        {item.unread > 0 && (
          <View style={styles.unreadBadge}>
            <Text style={styles.unreadText}>{item.unread}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Search"
            placeholderTextColor="#fff"
            style={styles.searchInput}
          />
          <TouchableOpacity>
            <Text style={styles.cameraIcon}>📷</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Online Friends</Text>
      <FlatList
        data={onlineFriends}
        renderItem={renderOnlineFriend}
        horizontal
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 10 }}
        showsHorizontalScrollIndicator={false}
      />

      <Text style={styles.sectionTitle}>Messages</Text>

      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      <View style={styles.bottomTab}>
        <TouchableOpacity>
          <Text style={styles.tabIcon}>🏠</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.tabIcon}>💬</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.tabIcon}>🔔</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.tabIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.fab}>
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

function ChatScreen({ navigation, route }) {
  const { name } = route.params;
  const [message, setMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { id: '1', fromMe: false, text: `Hi ${name}, how are you?` },
    { id: '2', fromMe: true, text: 'I’m good, thanks! What about you?' },
  ]);

  const sendMessage = () => {
    if (message.trim()) {
      setChatMessages((prevMessages) => [
        ...prevMessages,
        { id: String(prevMessages.length + 1), fromMe: true, text: message },
      ]);
      setMessage('');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.chatHeader}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.chatHeaderText}>{name}</Text>
      </View>
      <ScrollView contentContainerStyle={styles.chatContainer}>
        {chatMessages.map((msg) => (
          <View
            key={msg.id}
            style={[
              styles.chatBubble,
              msg.fromMe ? styles.myBubble : styles.theirBubble,
            ]}
          >
            <Text style={styles.chatText}>{msg.text}</Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.messageInput}
          placeholder="Type a message"
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Chat" component={ChatScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    backgroundColor: '#0056d2',
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 20,
    height: 45,
    fontSize: 16,
    flex: 1,
  },
  cameraIcon: {
    fontSize: 24,
    marginLeft: 10,
    color: '#fff',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 5,
  },
  messageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  avatar: { width: 50, height: 50, borderRadius: 25 },
  onlineAvatar: {
    width: 55,
    height: 55,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: 'green',
  },
  messageContent: { flex: 1, marginLeft: 15 },
  name: { fontWeight: '600', fontSize: 16 },
  message: { color: '#555', marginTop: 2 },
  meta: { alignItems: 'flex-end' },
  time: { fontSize: 12, color: '#999' },
  unreadBadge: {
    marginTop: 5,
    backgroundColor: '#0056d2',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  unreadText: { color: '#fff', fontSize: 12 },
  bottomTab: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    borderTopWidth: 0.5,
    borderTopColor: '#ccc',
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabIcon: { fontSize: 24 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 70,
    backgroundColor: '#f03',
    width: 55,
    height: 55,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  fabText: { color: '#fff', fontSize: 28, marginBottom: 2 },
  chatHeader: {
    padding: 20,
    backgroundColor: '#0056d2',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 70,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 20,
  },
  chatHeaderText: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
  },
  chatContainer: {
    padding: 20,
    flexGrow: 1,
  },
  chatBubble: {
    maxWidth: '70%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 10,
  },
  myBubble: {
    backgroundColor: '#0056d2',
    alignSelf: 'flex-end',
    borderTopRightRadius: 0,
  },
  theirBubble: {
    backgroundColor: '#eee',
    alignSelf: 'flex-start',
    borderTopLeftRadius: 0,
  },
  chatText: {
    color: '#000',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#ccc',
    alignItems: 'center',
  },
  messageInput: {
    flex: 1,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 15,
    height: 45,
    marginRight: 10,
  },
  sendButton: {
    backgroundColor: '#0056d2',
    borderRadius: 25,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonText: {
    color: '#fff',
  },
});
