import React from "react";
import { View, FlatList, Text, ListRenderItem } from "react-native";

import ImageItem from "../../Components/ImageItem/ImageItem.component";
import LoadingComponent from "../../Components/Loading/Loading.component";

import { Photo, PhotoGalleryProps } from "./PhotoGallery.types";
import { styles } from "./PhotoGallery.styles";

const renderPhotoItem: ListRenderItem<Photo> = ({ item }) => ( 
  <ImageItem uri={item.download_url} author={item.author} /> 
);

const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  photos,
  loading,
  error,
  loadMore,
}) => {
  return (
    <View style={styles.container}>
      {error && <Text style={styles.error}>Error: {error}</Text>}

      <FlatList
        data={photos}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        numColumns={2}
        renderItem={renderPhotoItem}
        contentContainerStyle={styles.list}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading ? LoadingComponent : null
        }
      />
    </View>
  );
};

export default PhotoGallery;
