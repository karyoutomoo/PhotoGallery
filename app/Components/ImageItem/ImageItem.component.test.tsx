import { NativeModules } from "react-native";

import { onFavoritePress } from "./ImageItem.component";

jest
  .mock('react-native', () => ({
    NativeModules: {
      ToastModule: {
        showToast: jest.fn()
      },
    },
    StyleSheet: {
      create: jest.fn((style) => style)
    }
  }))
  .mock('react-native-vector-icons/FontAwesome', () => {
    return (props: any) => {
      return <>{`Icon: ${props.name}`}</>;
    };
  }).mock('../../Utils/Image.utils', () => ({
    resizeImage: (uri: string) => uri,
  }));

describe("onFavoritePress", () => {
  afterEach(() => {
    jest.clearAllMocks();
  })

  it("toggles liked state from false to true and shows toast", () => {
    const setLiked = jest.fn((updater: (prev: boolean) => boolean) => {
      const prev = false;
      const next = updater(prev);
      return next;
    });

    const handler = onFavoritePress(setLiked, "Author 1");
    handler();

    expect(setLiked).toHaveBeenCalled();
    expect(NativeModules.ToastModule.showToast).toHaveBeenCalledWith(
      "You liked an image by author Author 1!"
    );
  });

  it("toggles liked state from true to false and does not show toast", () => {
    const setLiked = jest.fn((updater: (prev: boolean) => boolean) => {
      const prev = true;
      const next = updater(prev);
      return next;
    });

    const handler = onFavoritePress(setLiked, "Author 2");
    handler();

    expect(setLiked).toHaveBeenCalled();
    expect(NativeModules.ToastModule.showToast).not.toHaveBeenCalled();
  });
});
