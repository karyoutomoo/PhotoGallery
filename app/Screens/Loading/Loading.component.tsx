import { ActivityIndicator, View } from "react-native";

import { styles } from "./Loading.styles";

const LoadingComponent = () => (
    <View style={styles.container}>
        <ActivityIndicator size="large" color="#000" />
    </View>
);

export default LoadingComponent;