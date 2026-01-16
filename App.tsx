import { StatusBar, useColorScheme, View } from "react-native";
import { SafeAreaProvider, useSafeAreaInsets, EdgeInsets } from "react-native-safe-area-context";

import PhotoGallery from "./app/Screens/PhotoGallery";

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

const styles = (insets: EdgeInsets) => ({
  flex: 1,
  paddingTop: insets.top,
  paddingBottom: insets.bottom,
  paddingLeft: insets.left,
  paddingRight: insets.right,
});

const AppContent = () => {
  const insets = useSafeAreaInsets();

  return (
    <View testID={"PhotoGallery"} style={styles(insets)}>
      <PhotoGallery />
    </View>
  );
}

export default App;
