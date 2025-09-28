import { View, Text, StyleSheet, Pressable } from 'react-native'
import React from 'react'

export default function login() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Stash</Text>
      <Text style={styles.subheading}>Keep your photos organized and accessible</Text>

      <Pressable style={styles.button} onPress={() => { /* Handle Google Sign-In */ }}>
        <Text style={styles.buttonText}>Sign in with Google</Text>
      </Pressable>
    </View>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    margin: 7,
    color: '#ffffff',
  },
  subheading: {
    fontSize: 16,
    color: '#ffffff',
    paddingHorizontal: 20,
    textAlign: 'center',
  },
  button: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#810ccfff',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
})