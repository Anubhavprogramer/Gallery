import { Ionicons } from '@expo/vector-icons'
import * as ImagePicker from 'expo-image-picker'
import React, { useState } from 'react'
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
// import { View } from './themed-view'
// import { Text } from './themed-text'

interface UploadModalProps {
  visible: boolean
  onClose: () => void
  onImageUploaded: (imageUri: string, caption: string) => void
}

export const UploadModal: React.FC<UploadModalProps> = ({
  visible,
  onClose,
  onImageUploaded,
}) => {
  const [loading, setLoading] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [caption, setCaption] = useState('')

  const resetModal = () => {
    setSelectedImage(null)
    setCaption('')
    setLoading(false)
  }

  const handleClose = () => {
    resetModal()
    onClose()
  }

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
        setSelectedImage(result.assets[0].uri)
        console.log('Image selected from gallery')
      }
    } catch (error) {
      console.error('Gallery picker error:', error)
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
        setSelectedImage(result.assets[0].uri)
        console.log('Photo taken with camera')
      }
    } catch (error) {
      console.error('Camera error:', error)
      Alert.alert('Error', 'Failed to take photo')
    } finally {
      setLoading(false)
    }
  }

  const handleUpload = async () => {
    if (!selectedImage) {
      Alert.alert('Error', 'Please select an image first')
      return
    }

    if (!caption.trim()) {
      Alert.alert('Caption Required', 'Please add a caption for your photo')
      return
    }

    setLoading(true)
    try {
      // Here you can add any upload logic (e.g., upload to server)
      // For now, we'll just pass the data back to the parent
      onImageUploaded(selectedImage, caption.trim())
      handleClose()
    } catch (error) {
      console.error('Upload error:', error)
      Alert.alert('Error', 'Failed to upload image')
    } finally {
      setLoading(false)
    }
  }

  const renderUploadScreen = () => {
    return (
        
      <View style={styles.modalContent}>
        
        <ScrollView style={styles.formContent} showsVerticalScrollIndicator={false}>
          <View style={styles.modalHeader}>
          <Text style={styles.modalTitle}>Upload Image</Text>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#666" />
          </TouchableOpacity>
        </View>
          {/* Image Selection Section */}
          <View style={styles.imageSection}>
            <Text style={styles.sectionTitle}>Add Photo</Text>
            
            {selectedImage ? (
              <View style={styles.selectedImageContainer}>
                <Image source={{ uri: selectedImage }} style={styles.selectedImage} />
                <TouchableOpacity 
                style={styles.removeImageButton}
                onPress={() => setSelectedImage(null)}
                >
                <Ionicons name="trash-outline" size={16} color="#ff6b6b" />
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.imageSelectionContainer}>
                <TouchableOpacity
                  style={[styles.imageOptionButton, loading && styles.disabledButton]}
                  onPress={takePhoto}
                  disabled={loading}
                >
                  <Ionicons name="camera" size={24} color="#007AFF" />
                  <Text style={styles.imageOptionText}>Take Photo</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.imageOptionButton, loading && styles.disabledButton]}
                  onPress={pickFromGallery}
                  disabled={loading}
                >
                  <Ionicons name="images" size={24} color="#007AFF" />
                  <Text style={styles.imageOptionText}>Gallery</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Caption Section */}
          <View style={styles.captionSection}>
            <View style={styles.captionHeader}>
              <Text style={styles.sectionTitle}>Caption</Text>
              <View style={styles.voiceHint}>
                <Ionicons name="mic-outline" size={16} color="#666" />
                <Text style={styles.voiceHintText}>Use keyboard voice input</Text>
              </View>
            </View>
            <TextInput
              style={[
                styles.captionInput,
                !caption.trim() && selectedImage && styles.requiredInput
              ]}
              placeholder="Write about your photo or tap the microphone on your keyboard..."
              placeholderTextColor="#999"
              multiline
              numberOfLines={4}
              value={caption}
              onChangeText={setCaption}
              maxLength={500}
              returnKeyType="done"
              enablesReturnKeyAutomatically={true}
            />
            <View style={styles.inputFooter}>
              <Text style={styles.hintText}>💡 Tip: Use your keyboard&apos;s microphone button for voice input</Text>
              <Text style={styles.characterCount}>{caption.length}/500</Text>
            </View>
          </View>
        </ScrollView>
        <TouchableOpacity
            style={[
                styles.uploadButton, 
                loading && styles.disabledButton,
                (!selectedImage || !caption.trim()) && styles.disabledButton
            ]}
            onPress={handleUpload}
            disabled={loading || !selectedImage || !caption.trim()}
            >
            <Text style={styles.uploadButtonText}>
                {loading ? 'Uploading...' : 'Upload Image'}
            </Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        <TouchableOpacity 
          style={styles.overlay} 
          onPress={handleClose}
          activeOpacity={1}
        >
          <TouchableOpacity 
            style={styles.modalContainer}
            onPress={(e) => e.stopPropagation()}
            activeOpacity={1}
          >
            {renderUploadScreen()}
          </TouchableOpacity>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    maxHeight: '85%',
    minHeight: '70%',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  formContent: {
    flexGrow: 1,
    flexDirection: 'column',
    // justifyContent: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    // paddingTop: 7,
    paddingHorizontal: 15,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'stretch',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    flex: 1,
    paddingVertical: 10,
    // paddingHorizontal: 16,
    // marginBottom: 15,
    // alignItems: 'center',
    justifyContent: 'center',
    // alignItems: 'start',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    // textAlign: 'center',
  },
  closeButton: {
    padding: 4,
  },
  imageSection: {
    marginBottom: 12,
  },
  captionSection: {
    marginBottom: 12,
  },
  captionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  voiceHint: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  voiceHintText: {
    fontSize: 10,
    color: '#666',
    marginLeft: 4,
    fontStyle: 'italic',
  },
  hintText: {
    fontSize: 10,
    color: '#007AFF',
    flex: 1,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6e6c6cff',
    marginBottom: 4,
  },
  selectedImageContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  selectedImage: {
    width: '100%',
    height: 150,
    borderRadius: 12,
    resizeMode: 'cover',
    backgroundColor: '#f0f0f0',
  },
  imageActions: {
    marginTop: 12,
  },
  removeImageButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    backgroundColor: '#fff5f5',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ffe6e6',
  },
  removeImageText: {
    color: '#ff6b6b',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
  imageSelectionContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  imageOptionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  disabledButton: {
    opacity: 0.6,
  },
  imageOptionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#007AFF',
    marginLeft: 8,
  },
  captionInput: {
    borderWidth: 1,
    borderColor: '#e9ecef',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#333',
    backgroundColor: '#f8f9fa',
    textAlignVertical: 'top',
    minHeight: 100,
  },
  requiredInput: {
    borderColor: '#ff6b6b',
    backgroundColor: '#fff5f5',
  },
  inputFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  requiredText: {
    fontSize: 12,
    color: '#ff6b6b',
    fontWeight: '500',
  },
  characterCount: {
    fontSize: 12,
    color: '#666',
  },
  uploadButton: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  uploadButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
})