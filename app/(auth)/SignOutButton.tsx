import { useClerk } from '@clerk/clerk-expo'
import React from 'react'
import { Alert, StyleSheet, Text, TouchableOpacity } from 'react-native'

export const SignOutButton = () => {
  // Use `useClerk()` to access the `signOut()` function
  const { signOut } = useClerk()
  
  const handleSignOut = async () => {
    try {
      await signOut()
      // Will automatically redirect to sign-in due to auth guards
    } catch (err: any) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2))
      Alert.alert('Error', 'Failed to sign out. Please try again.')
    }
  }
  
  return (
    <TouchableOpacity style={styles.button} onPress={handleSignOut}>
      <Text style={styles.buttonText}>Sign out</Text>
    </TouchableOpacity>
  )
}

// Add default export
export default SignOutButton

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#FF3B30',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
})