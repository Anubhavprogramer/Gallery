import React, { useState } from 'react'
import { StyleSheet} from 'react-native'
import { ThemedView } from '@/components/themed-view'
import * as ImagePicker from 'expo-image-picker';
import { Button } from '@react-navigation/elements';

export default function Page() {

  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if(!permissionResult.granted){
      alert("Permission to access camera roll is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    
    if(!permissionResult.granted){
      alert("Permission to access camera is required!");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };


  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.sectionOne}>
        <Button style={styles.ButtonStyle} onPress={pickImage}>
          Pick an image from camera roll
        </Button>
        <Button style={styles.ButtonStyle} onPress={takePhoto}>
          Take a photo
        </Button>
      </ThemedView>

      <ThemedView style={styles.sectionTwo}>

      </ThemedView>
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
  sectionOne: {
    flex: 1,
    justifyContent: 'center',
  },
  sectionTwo: {
    flex: 1,
    justifyContent: 'center',
  },
  ButtonStyle:{
    marginVertical: 10,
    borderRadius: 5,
    padding: 10,
    color: 'white',
  }

})