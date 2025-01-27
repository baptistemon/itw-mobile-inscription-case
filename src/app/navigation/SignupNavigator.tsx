import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FirstNameScreen } from 'src/app/navigation/signup/FirstNameScreen';
import { LastNameScreen } from 'src/app/navigation/signup/LastNameScreen';
import type { SignupStackParamList } from 'src/app/navigation/SignupStackParamList';

const SignupStack = createNativeStackNavigator<SignupStackParamList>();

export const SignupNavigator = () => {
  return (
    <SignupStack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="FirstName"
    >
      <SignupStack.Screen name="FirstName" component={FirstNameScreen} />
      <SignupStack.Screen name="LastName" component={LastNameScreen} />
    </SignupStack.Navigator>
  );
};
