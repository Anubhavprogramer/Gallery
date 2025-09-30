import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { ThemedView } from './themed-view'
import { ThemedText } from './themed-text'

interface CustomHeaderProps {
  title: string
  onUploadPress: () => void
}

export const CustomHeader: React.FC<CustomHeaderProps> = ({
  title,
  onUploadPress,
}) => {
  const insets = useSafeAreaInsets()

  return (
    <ThemedView style={[styles.container, { paddingTop: insets.top + 10 }]}>
      <View style={styles.content}>
        <ThemedText style={styles.title}>{title}</ThemedText>
        <TouchableOpacity style={styles.uploadButton} onPress={onUploadPress}>
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      </View>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: {
    // backgroundColor: '#007AFF',
    paddingBottom: 15,
    paddingHorizontal: 20,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  uploadButton: {
    // backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    // borderColor: 'rgba(255, 255, 255, 0.3)',
  },
})