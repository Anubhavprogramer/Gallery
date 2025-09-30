import { Ionicons } from '@expo/vector-icons'
import * as ImagePicker from 'expo-image-picker'
import React, { useState } from 'react'
import {
    Alert,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'

interface UploadModalProps {
  visible: boolean
  onClose: () => void
  onImageSelected: (uri: string) => void
}

export const UploadModal: React.FC<UploadModalProps> = ({
  visible,
  onClose,
  onImageSelected,
}) => {
  const [loading, setLoading] = useState(false)

  const pickFromGallery = async () => {
    setLoading(true)
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync()

      if (!permissionResult.granted) {
        Alert.alert(
          'Permission Required',
          'Permission to access camera roll is required!'
        )
        return
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
        allowsMultipleSelection: false,
      })

      if (!result.canceled && result.assets[0]) {
        onImageSelected(result.assets[0].uri)
        onClose()
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image from gallery')
    } finally {
      setLoading(false)
    }
  }

  const takePhoto = async () => {
    setLoading(true)
    try {
      const permissionResult = await ImagePicker.requestCameraPermissionsAsync()

      if (!permissionResult.granted) {
        Alert.alert(
          'Permission Required',
          'Permission to access camera is required!'
        )
        return
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      })

      if (!result.canceled && result.assets[0]) {
        onImageSelected(result.assets[0].uri)
        onClose()
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to take photo')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <View style={styles.modalContainer}>
          <Pressable onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Upload Image</Text>
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                  <Ionicons name="close" size={24} color="#666" />
                </TouchableOpacity>
              </View>

              <View style={styles.optionsContainer}>
                <TouchableOpacity
                  style={[styles.optionButton, loading && styles.disabledButton]}
                  onPress={takePhoto}
                  disabled={loading}
                >
                  <Ionicons name="camera" size={32} color="#007AFF" />
                  <Text style={styles.optionText}>Take Photo</Text>
                  <Text style={styles.optionSubtext}>Use camera to capture</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.optionButton, loading && styles.disabledButton]}
                  onPress={pickFromGallery}
                  disabled={loading}
                >
                  <Ionicons name="images" size={32} color="#007AFF" />
                  <Text style={styles.optionText}>Choose from Gallery</Text>
                  <Text style={styles.optionSubtext}>Select from photos</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 20,
    paddingBottom: 40,
    paddingHorizontal: 20,
    minHeight: 280,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  optionsContainer: {
    gap: 16,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  disabledButton: {
    opacity: 0.6,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 16,
    flex: 1,
  },
  optionSubtext: {
    fontSize: 14,
    color: '#666',
    marginLeft: 16,
    flex: 1,
  },
})