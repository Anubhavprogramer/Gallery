import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { UploadModal } from '@/components/UploadModal'
import { GalleryItem, storageService } from '@/services/StorageService'
import { Ionicons } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import React, { useEffect, useLayoutEffect, useState } from 'react'
import {
  Alert,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'

const { width } = Dimensions.get('window')
const imageSize = (width - 60) / 3 // 3 images per row with 20px padding and 10px gaps

export default function Page() {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([])
  const [uploadModalVisible, setUploadModalVisible] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const navigation = useNavigation()

  // Load gallery items from storage on component mount
  useEffect(() => {
    loadGalleryItems()
  }, [])

  const loadGalleryItems = async () => {
    try {
      const items = await storageService.loadGalleryItems()
      setGalleryItems(items)
    } catch (error) {
      console.error('Error loading gallery items:', error)
      Alert.alert('Error', 'Failed to load gallery items')
    } finally {
      setIsLoading(false)
    }
  }

  // Add upload button to header
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => setUploadModalVisible(true)}
        >
          <Ionicons name="add" size={24} color="white" />
        </TouchableOpacity>
      ),
    })
  }, [navigation])

  const handleImageUploaded = async (uri: string, caption: string) => {
    try {
      const newItem: GalleryItem = {
        id: Date.now().toString(),
        uri,
        caption,
        timestamp: Date.now(),
      }
      
      // Copy image to permanent storage
      const localPath = await storageService.copyImageToPermanentStorage(uri, newItem.id)
      newItem.localPath = localPath
      newItem.uri = localPath
      
      const updatedItems = [newItem, ...galleryItems]
      setGalleryItems(updatedItems)
      await storageService.saveGalleryItems(updatedItems)
    } catch (error) {
      console.error('Error saving image:', error)
      Alert.alert('Error', 'Failed to save image')
    }
  }

  const deleteGalleryItem = async (itemId: string) => {
    Alert.alert(
      'Delete Photo',
      'Are you sure you want to delete this photo?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const updatedItems = await storageService.deleteGalleryItem(itemId, galleryItems)
              setGalleryItems(updatedItems)
            } catch (error) {
              console.error('Error deleting item:', error)
              Alert.alert('Error', 'Failed to delete photo')
            }
          }
        }
      ]
    )
  }

  const renderEmptyState = () => (
    <ThemedView style={styles.emptyContainer}>
      <Ionicons name="images-outline" size={80} color="#ccc" />
      <ThemedText style={styles.emptyTitle}>Your Gallery is Empty</ThemedText>
      <ThemedText style={styles.emptySubtitle}>
        Tap the + button above to add your first photo
      </ThemedText>
      <TouchableOpacity
        style={styles.emptyButton}
        onPress={() => setUploadModalVisible(true)}
      >
        <Ionicons name="add" size={20} color="white" />
        <ThemedText style={styles.emptyButtonText}>Add Photo</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  )

  const renderImageGrid = () => (
    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      <ThemedView style={styles.gridContainer}>
        {galleryItems.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={styles.imageContainer}
            onLongPress={() => deleteGalleryItem(item.id)}
          >
            <Image source={{ uri: item.uri }} style={styles.image} />
            {item.caption ? (
              <ThemedView style={styles.captionOverlay}>
                <ThemedText style={styles.captionText}>
                  {item.caption}
                </ThemedText>
              </ThemedView>
            ) : null}
            <TouchableOpacity 
              style={styles.deleteButton}
              onPress={() => deleteGalleryItem(item.id)}
            >
              <Ionicons name="trash-outline" size={16} color="white" />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ThemedView>
    </ScrollView>
  )

  return (
    <ThemedView style={styles.container}>
      {isLoading ? (
        <ThemedView style={styles.loadingContainer}>
          <Ionicons name="refresh" size={40} color="#007AFF" />
          <ThemedText style={styles.loadingText}>Loading your gallery...</ThemedText>
        </ThemedView>
      ) : galleryItems.length === 0 ? (
        renderEmptyState()
      ) : (
        renderImageGrid()
      )}

      <UploadModal
        visible={uploadModalVisible}
        onClose={() => setUploadModalVisible(false)}
        onImageUploaded={handleImageUploaded}
      />
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerButton: {
    borderRadius: 20,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 1,
  },
  scrollView: {
    flex: 1,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 20,
    gap: 10,
  },
  imageContainer: {
    width: imageSize,
    height: imageSize,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  captionOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 8,
  },
  captionText: {
    color: 'white',
    fontSize: 12,
    lineHeight: 14,
  },
  deleteButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(255, 0, 0, 0.8)',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  loadingText: {
    fontSize: 16,
    marginTop: 16,
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    gap: 8,
  },
  emptyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
})