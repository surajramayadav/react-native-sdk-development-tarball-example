/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StatusBar, StyleSheet, useColorScheme, View, Text } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import HelloApp from 'rn-hello-tarball-sdk';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>RNConsumSDK App</Text>
      <View style={styles.sdkContainer}>
        <Text style={styles.subHeader}>Imported SDK Component:</Text>
        <HelloApp />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5FCFF',
  },
  header: {
    fontSize: 20,
    textAlign: 'center',
    margin: 10,
    fontWeight: 'bold',
  },
  subHeader: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
  },
  sdkContainer: {
    flex: 1,
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
  },
});

export default App;
