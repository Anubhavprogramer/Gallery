import React from 'react'
import { StyleSheet} from 'react-native'
import { GoogleSignIn } from './GoogleSignIn'
import { ThemedView } from '@/components/themed-view'
import { ThemedText } from '@/components/themed-text'

export default function Page() {

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>
        Welcome to Stash
      </ThemedText>
      <ThemedText style={styles.subheading}>
        The Only place for all your Snaps
      </ThemedText>
      <GoogleSignIn />
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title:{
    fontSize: 28,
    fontWeight: 'bold',
    marginVertical: 10,
    textAlign: 'center',
  },
  subheading:{
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  }
})