import AsyncStorage from '@react-native-async-storage/async-storage'
import * as FileSystem from 'expo-file-system/legacy'

export interface GalleryItem {
  id: string
  uri: string
  caption: string
  timestamp: number
  localPath?: string
}

const STORAGE_KEY = '@gallery_items'
const IMAGES_DIR = FileSystem.documentDirectory + 'gallery_images/'

class StorageService {
  // Ensure the images directory exists
  private async ensureImagesDirExists() {
    const dirInfo = await FileSystem.getInfoAsync(IMAGES_DIR)
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(IMAGES_DIR, { intermediates: true })
    }
  }

  // Copy image to permanent storage
  async copyImageToPermanentStorage(sourceUri: string, itemId: string): Promise<string> {
    try {
      await this.ensureImagesDirExists()
      const fileExtension = sourceUri.split('.').pop() || 'jpg'
      const fileName = `${itemId}.${fileExtension}`
      const destinationUri = IMAGES_DIR + fileName

      // Copy the file to permanent storage
      await FileSystem.copyAsync({
        from: sourceUri,
        to: destinationUri,
      })

      return destinationUri
    } catch (error) {
      console.error('Error copying image to permanent storage:', error)
      throw error
    }
  }

  // Save gallery items to AsyncStorage
  async saveGalleryItems(items: GalleryItem[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch (error) {
      console.error('Error saving gallery items:', error)
      throw error
    }
  }

  // Load gallery items from AsyncStorage
  async loadGalleryItems(): Promise<GalleryItem[]> {
    try {
      const storedItems = await AsyncStorage.getItem(STORAGE_KEY)
      if (storedItems) {
        const parsedItems: GalleryItem[] = JSON.parse(storedItems)
        
        // Verify that local files still exist and update URIs
        const validItems: GalleryItem[] = []
        for (const item of parsedItems) {
          if (item.localPath) {
            const fileInfo = await FileSystem.getInfoAsync(item.localPath)
            if (fileInfo.exists) {
              validItems.push({ ...item, uri: item.localPath })
            }
          } else {
            validItems.push(item)
          }
        }
        
        return validItems
      }
      return []
    } catch (error) {
      console.error('Error loading gallery items:', error)
      return []
    }
  }

  // Delete gallery item and its associated file
  async deleteGalleryItem(itemId: string, items: GalleryItem[]): Promise<GalleryItem[]> {
    try {
      const itemToDelete = items.find(item => item.id === itemId)
      
      // Delete the local file if it exists
      if (itemToDelete?.localPath) {
        const fileInfo = await FileSystem.getInfoAsync(itemToDelete.localPath)
        if (fileInfo.exists) {
          await FileSystem.deleteAsync(itemToDelete.localPath)
        }
      }
      
      // Remove item from array
      const updatedItems = items.filter(item => item.id !== itemId)
      
      // Save updated items
      await this.saveGalleryItems(updatedItems)
      
      return updatedItems
    } catch (error) {
      console.error('Error deleting gallery item:', error)
      throw error
    }
  }

  // Clear all gallery data
  async clearAllData(): Promise<void> {
    try {
      // Remove all stored items
      await AsyncStorage.removeItem(STORAGE_KEY)
      
      // Delete all image files
      const dirInfo = await FileSystem.getInfoAsync(IMAGES_DIR)
      if (dirInfo.exists) {
        await FileSystem.deleteAsync(IMAGES_DIR)
      }
    } catch (error) {
      console.error('Error clearing all data:', error)
      throw error
    }
  }
}

export const storageService = new StorageService()