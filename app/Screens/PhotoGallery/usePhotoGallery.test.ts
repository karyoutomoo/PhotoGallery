import { renderHook, act, waitFor } from "@testing-library/react-native";
import usePhotoGallery from "./usePhotoGallery";
import { DEFAULT_PAGE, DEFAULT_LIMIT, GALLERY_URL } from "../../Constants";

const mockPhotos = [
  { id: "1", author: "Author 1", download_url: "url1" },
  { id: "2", author: "Author 2", download_url: "url2" },
];

describe("usePhotoGallery", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("fetches photos on initial mount", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockPhotos,
    });

    const { result } = renderHook(() => usePhotoGallery());

    await waitFor(() => expect(result.current.photos).toEqual(mockPhotos));

    expect(global.fetch).toHaveBeenCalledWith(
      `${GALLERY_URL}?page=${DEFAULT_PAGE}&limit=${DEFAULT_LIMIT}`
    );
  });

  it("sets error when fetch fails", async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false });

    const { result } = renderHook(() => usePhotoGallery());

    await waitFor(() => expect(result.current.error).toBe("Failed to fetch photos"));

    expect(result.current.photos).toEqual([]);
  });

  it("refetch resets photos and calls fetch again", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockPhotos,
    });

    const { result } = renderHook(() => usePhotoGallery());

    await waitFor(() => expect(result.current.photos).toEqual(mockPhotos));

    act(() => {
      result.current.refetch();
    });

    await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(2));
  });

  it("loadMore increments page and triggers fetch", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockPhotos,
    });

    const { result } = renderHook(() => usePhotoGallery());

    await waitFor(() => expect(result.current.photos).toEqual(mockPhotos));

    act(() => {
      result.current.loadMore();
    });

    await waitFor(() =>
      expect(global.fetch).toHaveBeenCalledWith(
        `${GALLERY_URL}?page=${DEFAULT_PAGE + 1}&limit=${DEFAULT_LIMIT}`
      )
    );
  });
});
