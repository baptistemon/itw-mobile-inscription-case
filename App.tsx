/* eslint-disable @typescript-eslint/no-require-imports */
import { NavigationContainer } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { IntlProvider } from 'src/app/i18n/IntlProvider';
import { SignupNavigator } from 'src/app/navigation/SignupNavigator';

import { SignupContextProvider } from '#modules/signup/domain/SignupContext';

export default function App() {
  useFonts({
    Inter: require('./assets/fonts/Inter.ttf'),
    Raleway: require('./assets/fonts/Raleway.ttf'),
  });

  return (
    <IntlProvider>
      <NavigationContainer>
        <SafeAreaProvider>
          <KeyboardProvider>
            <StatusBar style="auto" />
            <SignupContextProvider>
              <SignupNavigator />
            </SignupContextProvider>
          </KeyboardProvider>
        </SafeAreaProvider>
      </NavigationContainer>
    </IntlProvider>
  );
}
