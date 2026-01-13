// PhotoGallery.container.tsx
import React, { useEffect, useState, useCallback } from "react";

import { DEFAULT_PAGE, DEFAULT_LIMIT } from "../../Constants";

import PhotoGallery from "./PhotoGallery.component";
import type { Photo } from "./PhotoGallery.types";

const PhotoGalleryContainer: React.FC = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [page, setPage] = useState(DEFAULT_PAGE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPhotos = useCallback(async (pageNum: number, limit: number) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://picsum.photos/v2/list?page=${pageNum}&limit=${limit}`
      );

      if (!res.ok) throw new Error("Failed to fetch photos");
      
      const data: Photo[] = await res.json();

      setPhotos((prev) => {
        const merged = [...prev, ...data];
        const unique = merged.filter(
          (item, index, self) => index === self.findIndex((t) => t.id === item.id)
        );
        return unique;
      });

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPhotos(page, DEFAULT_LIMIT);
  }, [page, fetchPhotos]);

  const refetch = () => {
    setPhotos([]);
    setPage(DEFAULT_PAGE);
    fetchPhotos(DEFAULT_PAGE, DEFAULT_LIMIT);
  };

  const loadMore = () => {
    setPage((prev) => prev + 1);
  };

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
