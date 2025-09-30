import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { SignOutButton } from '../(auth)/SignOutButton'
import { ThemedView } from '@/components/themed-view'

export default function profile() {
  return (
    <ThemedView>
        <SignOutButton />
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  userText: {
    fontSize: 16,
    marginBottom: 20,
    color: '#666',
  },
  authContainer: {
    alignItems: 'center',
    width: '100%',
    maxWidth: 300,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
})