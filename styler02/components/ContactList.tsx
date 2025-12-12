import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
import React from 'react';

export default function ContactList() {
  const isDarkMode = useColorScheme() === 'dark';
  const styles = StyleSheet.create({
    headingText: {
      fontSize: 24,
      fontWeight: 'bold',
      marginVertical: 16,
      color: isDarkMode ? '#fff' : '#222',
      textAlign: 'center',
    },
    container: {
      paddingHorizontal: 16,
    },
    userCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDarkMode ? '#222' : '#f9f9f9',
      borderRadius: 10,
      padding: 12,
      marginVertical: 8,
      shadowColor: isDarkMode ? '#000' : '#aaa',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 2,
    },
    userImage: {
      width: 56,
      height: 56,
      borderRadius: 28,
      marginRight: 16,
      borderWidth: 2,
      borderColor: isDarkMode ? '#444' : '#ddd',
    },
    userInfo: {
      flex: 1,
      flexDirection: 'column',
    },
    userName: {
      fontSize: 18,
      fontWeight: '600',
      color: isDarkMode ? '#fff' : '#222',
    },
    userStatus: {
      fontSize: 14,
      color: isDarkMode ? '#bbb' : '#555',
      marginTop: 2,
    },
  });

  const contacts = [
    {
      uid: 1,
      name: 'Mandeep Sharma',
      status: 'Learning App Development',
      imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
    },
    {
      uid: 2,
      name: 'Aman Gupta',
      status: 'React Native Enthusiast',
      imageUrl: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167',
    },
    {
      uid: 3,
      name: 'Priya Singh',
      status: 'UI/UX Designer',
      imageUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e',
    },
    {
      uid: 4,
      name: 'Rahul Verma',
      status: 'Backend Developer',
      imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9',
    },
    {
      uid: 5,
      name: 'Sneha Patel',
      status: 'Full Stack Developer',
      imageUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde',
    },
  ];

  return (
    <View>
      <Text style={styles.headingText}>ContactList</Text>
      <ScrollView style={styles.container} scrollEnabled={false}>
        {contacts.map(eachContact => (
          <View key={eachContact.uid} style={styles.userCard}>
            <Image
              source={{
                uri: eachContact.imageUrl,
              }}
              style={styles.userImage}
            />
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{eachContact.name}</Text>
              <Text style={styles.userStatus}>{eachContact.status}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
