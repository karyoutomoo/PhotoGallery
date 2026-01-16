import React from "react"
import { render } from "@testing-library/react-native"

import PhotoGalleryContainer from "./PhotoGallery.container"
import usePhotoGallery from "./usePhotoGallery"

jest
  .mock("./usePhotoGallery")
  .mock("./PhotoGallery.component", () => 'PhotoGalleryComponent');

const mockedUsePhotoGallery = usePhotoGallery as jest.Mock

describe("PhotoGalleryContainer snapshot", () => {
  it("renders correctly with mocked hook data", () => {
    const mockMethods = {
      photos: [{ id: "1", author: "Author 1", download_url: "url1" }],
      loading: false,
      error: null,
      refetch: jest.fn(),
      loadMore: jest.fn()
    }
    mockedUsePhotoGallery.mockReturnValue(mockMethods)

    const { toJSON } = render(<PhotoGalleryContainer />)
    expect(toJSON()).toMatchSnapshot()
  })
})
