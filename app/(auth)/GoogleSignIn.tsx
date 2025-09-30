import { useOAuth } from '@clerk/clerk-expo'
import { useRouter } from 'expo-router'
import * as WebBrowser from 'expo-web-browser'
import React from 'react'
import { Alert, StyleSheet, Text, TouchableOpacity } from 'react-native'

// This is required for the OAuth flow to work properly
WebBrowser.maybeCompleteAuthSession()

export const GoogleSignIn = () => {
  const { startOAuthFlow } = useOAuth({ strategy: 'oauth_google' })
  const router = useRouter()

  const onPress = async () => {
    try {
      const { createdSessionId, setActive } = await startOAuthFlow()

      if (createdSessionId) {
        setActive!({ session: createdSessionId })
        router.replace('/(tabs)')
      }
    } catch (err: any) {
      console.error('OAuth error', err)
      Alert.alert('Sign in failed', err.message || 'An error occurred during sign in')
    }
  }

  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}> Continue with Google</Text>
    </TouchableOpacity>
  )
}

// Add default export
export default GoogleSignIn

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#4285F4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginVertical: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
})