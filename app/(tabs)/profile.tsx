import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { storageService } from '@/services/StorageService'
import { useUser } from '@clerk/clerk-expo'
import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { Alert, Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import { SignOutButton } from '../(auth)/SignOutButton'

export default function Profile() {
  const { user } = useUser()

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will delete all your photos and data. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: async () => {
            try {
              await storageService.clearAllData()
              Alert.alert('Success', 'All data has been cleared')
            } catch (error) {
              console.error('Error clearing data:', error)
              Alert.alert('Error', 'Failed to clear data')
            }
          }
        }
      ]
    )
  }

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
        <TouchableOpacity style={styles.clearDataButton} onPress={handleClearData}>
          <Ionicons name="trash-outline" size={20} color="#ff4444" />
          <ThemedText style={styles.clearDataText}>Clear All Data</ThemedText>
        </TouchableOpacity>
        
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
    gap: 16,
    // paddingBottom: 40,
  },
  clearDataButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ff4444',
    backgroundColor: 'transparent',
  },
  clearDataText: {
    color: '#ff4444',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 8,
  },
})