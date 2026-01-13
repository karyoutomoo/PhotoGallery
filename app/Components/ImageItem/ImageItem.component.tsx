// ImageItem.component.tsx
import React, { useState } from "react";
import { View, Image, TouchableOpacity } from "react-native";

import Icon from "react-native-vector-icons/FontAwesome";

import { resizeImage } from "../../Utils/Image.utils";

import { ImageItemProps } from "./ImageItem.types";
import { styles } from "./ImageItem.styles";

const ImageItem: React.FC<ImageItemProps> = ({ uri }) => {
  const [liked, setLiked] = useState(false);
  const resizedImageUri = resizeImage(uri);

  return (
    <View style={styles.container}>
      <Image source={{ uri: resizedImageUri }} style={styles.image} />
      <TouchableOpacity
        style={styles.heartIcon}
        onPress={() => setLiked((prev) => !prev)}
      >
        <Icon name="heart" size={24} color={liked ? "red" : "grey"} />
      </TouchableOpacity>
    </View>
  );
};

export default ImageItem;
