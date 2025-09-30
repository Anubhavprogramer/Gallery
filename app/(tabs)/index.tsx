import { SignedIn, SignedOut, useUser } from '@clerk/clerk-expo'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { SignOutButton } from '../(auth)/SignOutButton'
import { GoogleSignIn } from '../(auth)/GoogleSignIn'

export default function Page() {
  const { user } = useUser()

  return (
    <View style={styles.container}>
      <SignedIn>
        <Text style={styles.welcomeText}>Welcome to Gallery!</Text>
        <Text style={styles.userText}>Hello {user?.firstName || user?.emailAddresses[0].emailAddress}</Text>
        <SignOutButton />
      </SignedIn>
      <SignedOut>
        <View style={styles.authContainer}>
          <Text style={styles.title}>Welcome to Gallery</Text>
          <Text style={styles.subtitle}>Sign in to access your photos</Text>
          <GoogleSignIn />
        </View>
      </SignedOut>
    </View>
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