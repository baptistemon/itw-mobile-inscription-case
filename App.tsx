/* eslint-disable @typescript-eslint/no-require-imports */
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { IntlProvider } from 'src/app/i18n/IntlProvider';

export default function App() {
  useFonts({
    Inter: require('./assets/fonts/Inter.ttf'),
    Raleway: require('./assets/fonts/Raleway.ttf'),
  });

  return (
    <IntlProvider>
      <View style={styles.container}>
        <Text>Open up App.tsx to start working on your app!</Text>
        <StatusBar style="auto" />
      </View>
    </IntlProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
