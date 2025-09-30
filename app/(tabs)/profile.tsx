import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { useUser } from '@clerk/clerk-expo'
import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { Image, StyleSheet, View } from 'react-native'
import { SignOutButton } from '../(auth)/SignOutButton'

export default function Profile() {
  const { user } = useUser()

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.profileSection}>
        <ThemedView style={styles.avatarContainer}>
          {user?.imageUrl ? (
            <Image 
              source={{ uri: user.imageUrl }} 
              style={styles.profileImage}
              defaultSource={require('@/assets/images/icon.png')}
            />
          ) : (
            <View style={styles.defaultAvatar}>
              <Ionicons name="person" size={50} color="#007AFF" />
            </View>
          )}
        </ThemedView>
        <ThemedText style={styles.name}>
          {user?.firstName || user?.emailAddresses[0].emailAddress || 'User'}
        </ThemedText>
        <ThemedText style={styles.email}>
          {user?.emailAddresses[0].emailAddress}
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.actionsSection}>
        <SignOutButton />
      </ThemedView>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#f8f9fa',
    padding: 20,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  avatarContainer: {
    marginBottom: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f0f0f0',
  },
  defaultAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f0f8ff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    // color: '#333',
    marginBottom: 8,
  },
  email: {
    fontSize: 16,
    // color: '#666',
  },
  actionsSection: {
    flex: 1,
    justifyContent: 'flex-end',
    // paddingBottom: 40,
  },
})