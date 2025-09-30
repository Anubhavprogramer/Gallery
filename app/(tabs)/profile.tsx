import { useUser } from '@clerk/clerk-expo'
import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet} from 'react-native'
import { SignOutButton } from '../(auth)/SignOutButton'
import { ThemedView } from '@/components/themed-view'
import { ThemedText } from '@/components/themed-text'

export default function Profile() {
  const { user } = useUser()

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.profileSection}>
        <ThemedView style={styles.avatarContainer}>
          <Ionicons name="person-circle" size={80} color="#007AFF" />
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