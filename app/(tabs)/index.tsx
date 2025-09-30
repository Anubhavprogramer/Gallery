import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { UploadModal } from '@/components/UploadModal'
import { Ionicons } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import React, { useLayoutEffect, useState } from 'react'
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'

const { width } = Dimensions.get('window')
const imageSize = (width - 60) / 3 // 3 images per row with 20px padding and 10px gaps

interface GalleryItem {
  id: string
  uri: string
  caption: string
  timestamp: number
}

export default function Page() {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([])
  const [uploadModalVisible, setUploadModalVisible] = useState(false)
  const navigation = useNavigation()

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

  const handleImageUploaded = (uri: string, caption: string) => {
    const newItem: GalleryItem = {
      id: Date.now().toString(),
      uri,
      caption,
      timestamp: Date.now(),
    }
    setGalleryItems(prev => [newItem, ...prev]) // Add new item at the beginning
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
          <TouchableOpacity key={item.id} style={styles.imageContainer}>
            <Image source={{ uri: item.uri }} style={styles.image} />
            {item.caption ? (
              <ThemedView style={styles.captionOverlay}>
                <ThemedText style={styles.captionText} numberOfLines={2}>
                  {item.caption}
                </ThemedText>
              </ThemedView>
            ) : null}
          </TouchableOpacity>
        ))}
      </ThemedView>
    </ScrollView>
  )

  return (
    <ThemedView style={styles.container}>
      {galleryItems.length === 0 ? renderEmptyState() : renderImageGrid()}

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