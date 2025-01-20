import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type SignupStackParamList = {
  FirstName: undefined;
  LastName: undefined;
  Email: undefined;
  PhoneNumber: undefined;
  Address: undefined;
  Summary: undefined;
};

// Type of the props of screen components in root stack
// Allows safe access to route params + navigator-specific actions
export type RootStackScreenProps<T extends keyof SignupStackParamList> =
  NativeStackScreenProps<SignupStackParamList, T>;

// Automatically type `useNavigation`, `ref`, `linking`, etc.
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    interface RootParamList extends SignupStackParamList {}
  }
}
