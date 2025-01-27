/* eslint-disable @typescript-eslint/no-require-imports */
import { NavigationContainer } from '@react-navigation/native';
import type { DefaultOptions } from '@tanstack/react-query';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { SystemBars } from 'react-native-edge-to-edge';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { IntlProvider } from 'src/app/i18n/IntlProvider';
import { SignupNavigator } from 'src/app/navigation/SignupNavigator';

import { SignupContextProvider } from '#modules/signup/domain/SignupContext';

const defaultOptions: DefaultOptions = {
  queries: {
    refetchOnWindowFocus: true,
    refetchOnReconnect: false,
    refetchOnMount: true,
    retryOnMount: true,
    retry: false,
  },
};

const queryClient = new QueryClient({ defaultOptions });

export default function App() {
  useFonts({
    Inter: require('./assets/fonts/Inter.ttf'),
    Raleway: require('./assets/fonts/Raleway.ttf'),
  });

  return (
    <IntlProvider>
      <NavigationContainer>
        <QueryClientProvider client={queryClient}>
          <SafeAreaProvider>
            <KeyboardProvider>
              <SystemBars style="dark" />
              <SignupContextProvider>
                <SignupNavigator />
              </SignupContextProvider>
            </KeyboardProvider>
          </SafeAreaProvider>
        </QueryClientProvider>
      </NavigationContainer>
    </IntlProvider>
  );
}
