import React, { useState } from "react";
import { View, StyleSheet, TouchableOpacity, Image, Alert } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useFormikContext } from "formik";
import ErrorMessage from "./ErrorMessage";

function PhotoUpload({ name }) {
  const [selectedImage, setSelectedImage] = useState("");
  const { errors, setFieldValue, touched } = useFormikContext();

  const handleUpload = () => {
    if (!selectedImage) selectImage();
    else
      Alert.alert("Delete", "Are you sure you want to delete this photo?", [
        { text: "No" },
        { text: "Yes", onPress: () => setSelectedImage(null) },
      ]);
  };

  const selectImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.5,
        base64: true,
      });

      if (result.canceled === true) {
        return;
      }
      // const base64Img = `data:image/jpg;base64,${result.assets[0].base64}`;
      setSelectedImage(result.assets[0].uri);
      setFieldValue(name, result.assets[0].uri);
    } catch (error) {
      console.log("Error reading an image", error);
    }
  };

  return (
    <>
      <TouchableOpacity onPress={handleUpload} activeOpacity={0.9}>
        <View style={styles.container}>
          {!selectedImage && (
            <MaterialCommunityIcons color="gray" name="image-plus" size={40} />
          )}
          {selectedImage && (
            <Image source={{ uri: selectedImage }} style={styles.image} />
          )}
        </View>
      </TouchableOpacity>
      <ErrorMessage error={errors[name]} visible={touched[name]} />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: "#DFE2E4",
    borderRadius: 15,
    height: 100,
    justifyContent: "center",
    marginVertical: 10,
    overflow: "hidden",
    width: 100,
  },
  image: {
    height: "100%",
    width: "100%",
  },
});

export default PhotoUpload;
