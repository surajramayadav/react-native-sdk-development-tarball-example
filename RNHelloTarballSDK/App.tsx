/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View, Button, NativeModules } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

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

  const handlePress = () => {
    const { HelloWorldModule } = NativeModules;
    if (HelloWorldModule) {
      HelloWorldModule.sayHello();
      console.log('Called HelloWorldModule.sayHello()');
    } else {
      console.error('HelloWorldModule is null');
    }
  };

  return (
    <View style={styles.container}>

      <View style={styles.buttonContainer}>
        <Button title="Say Hello from Native" onPress={handlePress} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  buttonContainer: {
    padding: 20,
    alignItems: 'center',
  },
});

export default App;
