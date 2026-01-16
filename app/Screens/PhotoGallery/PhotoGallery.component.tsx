import React from "react";
import { View, FlatList, ListRenderItem, ActivityIndicator } from "react-native";

import ImageItem from "../../Components/ImageItem/ImageItem.component";

import LoadingScreen from "../Loading/Loading.component";
import ErrorScreen from "../Error/Error.component";

import { Photo, PhotoGalleryProps } from "./PhotoGallery.types";
import { styles } from "./PhotoGallery.styles";

const renderPhotoItem: ListRenderItem<Photo> = ({ item }) => (
  <ImageItem uri={item.download_url} author={item.author} />
);

const renderFooter = () => (
    <View style={styles.footer}>
      <ActivityIndicator size="small" />
    </View>
  );

const renderMainContent = (photos: Photo[], loadMore: () => void): React.ReactNode => (
  <FlatList
    data={photos}
    keyExtractor={(item, index) => `${item.id}-${index}`}
    numColumns={2}
    initialNumToRender={10}
    renderItem={renderPhotoItem}
    removeClippedSubviews
    contentContainerStyle={styles.list}
    onEndReached={loadMore}
    onEndReachedThreshold={0.5} 
    ListFooterComponent={renderFooter}
  />
);

const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  photos,
  loading,
  error,
  refetch,
  loadMore,
}) => {
  const shouldRenderMainComponent = !loading && !error;

  return (
    <View style={styles.container}>
      {loading &&  <LoadingScreen />}
      {error && <ErrorScreen onRetry={refetch}/>}
      {shouldRenderMainComponent && renderMainContent(photos, loadMore)}
    </View>
  );
};

export default PhotoGallery;
