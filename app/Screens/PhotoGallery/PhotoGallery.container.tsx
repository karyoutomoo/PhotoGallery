import React from "react";

import PhotoGallery from "./PhotoGallery.component";
import usePhotoGallery from "./usePhotoGallery";

const PhotoGalleryContainer: React.FC = () => {
  const methods = usePhotoGallery();
  const { photos, loading, error, refetch, loadMore } = methods;

  return (
    <PhotoGallery
      photos={photos}
      loading={loading}
      error={error}
      refetch={refetch}
      loadMore={loadMore}
    />
  );
};

export default PhotoGalleryContainer;
