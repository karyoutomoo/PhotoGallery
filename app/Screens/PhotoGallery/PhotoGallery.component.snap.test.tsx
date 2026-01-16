import React from "react";
import { render } from '@testing-library/react-native';

import PhotoGallery from "./PhotoGallery.component";

jest
  .mock("../../Components/ImageItem/ImageItem.component", () => 'ImageItem')
  .mock("../Loading/Loading.component", () => 'LoadingScreen')
  .mock("../Error/Error.component", () => 'ErrorScreen');

const mockPhotos = [
  { id: "1", author: "Author 1", download_url: "url1" },
  { id: "2", author: "Author 2", download_url: "url2" }
]

describe("PhotoGallery snapshot tests", () => {
  it("renders loading state correctly", () => {
    const tree = render(
      <PhotoGallery
        photos={[]}
        loading={true}
        error={null}
        refetch={jest.fn()}
        loadMore={jest.fn()}
      />
    ).toJSON()
    expect(tree).toMatchSnapshot()
  })

  it("renders error state correctly", () => {
    const tree = render(
      <PhotoGallery
        photos={[]}
        loading={false}
        error={"Something went wrong"}
        refetch={jest.fn()}
        loadMore={jest.fn()}
      />
    ).toJSON()
    expect(tree).toMatchSnapshot()
  })

  it("renders photos list correctly", () => {
    const tree = render(
      <PhotoGallery
        photos={mockPhotos}
        loading={false}
        error={null}
        refetch={jest.fn()}
        loadMore={jest.fn()}
      />
    ).toJSON()
    expect(tree).toMatchSnapshot()
  })
})
