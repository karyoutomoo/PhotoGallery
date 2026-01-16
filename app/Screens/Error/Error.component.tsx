import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import { styles } from "./Error.styles";
import { ErrorProps } from "./Error.types";

const ErrorPage = ({ onRetry }: ErrorProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.errorTitle}>Error</Text>
        <Text style={styles.errorMessage}>
          Something went wrong! Please try again.
        </Text>
        <TouchableOpacity style={styles.button} onPress={onRetry}>
          <Text style={styles.buttonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default ErrorPage;
