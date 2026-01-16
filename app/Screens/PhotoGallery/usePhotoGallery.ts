import { useEffect, useState, useCallback, useRef } from "react";

import { DEFAULT_PAGE, DEFAULT_LIMIT, GALLERY_URL } from "../../Constants";

import type { Photo } from "./PhotoGallery.types";

const usePhotoGallery = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [page, setPage] = useState(DEFAULT_PAGE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isInitialFetchRef = useRef(true);
  const isFetchingRef = useRef(false);

  const fetchPhotos = useCallback(async (pageNum: number, limit: number) => {
    if(isFetchingRef.current) {
      return;
    }

    setError(null);

    try {
      const res = await fetch(
        `${GALLERY_URL}?page=${pageNum}&limit=${limit}`
      );

      if (!res.ok) throw new Error("Failed to fetch photos");
      
      const data: Photo[] = await res.json();

      setPhotos((prev) => {
        if (pageNum === DEFAULT_PAGE && prev.length === 0) {
          return data;
        }

        const merged = [...prev, ...data];
        const unique = merged.filter(
          (item, index, self) => index === self.findIndex((t) => t.id === item.id)
        );
        return unique;
      });

    } catch (err: any) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
  const runInitialFetch = async () => {
    if (isInitialFetchRef.current) {
      setLoading(true);
      await fetchPhotos(DEFAULT_PAGE, DEFAULT_LIMIT);
      setLoading(false);
      isInitialFetchRef.current = false;
    }
  };

  runInitialFetch();
}, [page, fetchPhotos]);

  useEffect(() => {
    const isLoadMore = !isInitialFetchRef.current && page !== DEFAULT_PAGE;
    if (isLoadMore) {
      fetchPhotos(page, DEFAULT_LIMIT);
    }
  }, [page, fetchPhotos]);

  const refetch = useCallback(() => {
    setPhotos([]);
    setPage(DEFAULT_PAGE);
    isInitialFetchRef.current = true;
    isFetchingRef.current = false;
    fetchPhotos(DEFAULT_PAGE, DEFAULT_LIMIT);
  }, [fetchPhotos]);

 const loadMore = useCallback(() => {
    if (!loading && !isFetchingRef.current) {
      setPage((prev) => prev + 1);
    }
  }, [loading]);

  return {
    photos, loading, error, refetch, loadMore
  }
}

export default usePhotoGallery;