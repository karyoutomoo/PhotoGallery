// ImageItem.component.tsx
import React, { useState } from "react";
import { View, Image, TouchableOpacity, NativeModules } from "react-native";

import Icon from "react-native-vector-icons/FontAwesome";

import { resizeImage } from "../../Utils/Image.utils";

import { ImageItemProps } from "./ImageItem.types";
import { styles } from "./ImageItem.styles";

const { ToastModule } = NativeModules;

const onFavoritePress = (setLiked: React.Dispatch<React.SetStateAction<boolean>>, author: string) => () => {
  setLiked((prev) => { 
    const next = !prev; 
    
    if (next) { 
      ToastModule.showToast(`You liked an image by author ${author}!`); 
    } 
    
    return next;
  });
}

const ImageItem: React.FC<ImageItemProps> = ({ uri, author }) => {
  const [liked, setLiked] = useState(false);
  const resizedImageUri = resizeImage(uri);

  return (
    <View style={styles.container}>
      <Image source={{ uri: resizedImageUri }} style={styles.image} />
      <TouchableOpacity
        style={styles.heartIcon}
        onPress={onFavoritePress(setLiked, author)}
      >
        <Icon name="heart" size={24} color={liked ? "red" : "grey"} />
      </TouchableOpacity>
    </View>
  );
};

export default ImageItem;
