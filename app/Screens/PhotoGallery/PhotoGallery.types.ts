export interface Photo {
  id: string;
  author: string;
  download_url: string;
}

export interface PhotoGalleryProps { 
    photos: Photo[]; 
    loading: boolean; 
    error: string | null; 
    loadMore: () => void; 
    refetch: () => void;
}
