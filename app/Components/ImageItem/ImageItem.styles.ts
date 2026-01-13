import { StyleSheet } from "react-native";

import { DEFAULT_HEIGHT, DEFAULT_WIDTH } from "../../Constants";

export const styles = StyleSheet.create({
  container: {
    position: "relative",
    margin: 5,
  },
  image: {
    width: DEFAULT_WIDTH,
    height: DEFAULT_HEIGHT,
    borderRadius: 8,
  },
  heartIcon: {
    position: "absolute",
    bottom: 10,
    right: 10,
  },
});
