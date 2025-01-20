import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FirstNameScreen } from 'src/app/navigation/signup/FirstNameScreen';
import type { SignupStackParamList } from 'src/app/navigation/SignupStackParamList';

const SignupStack = createNativeStackNavigator<SignupStackParamList>();

export const SignupNavigator = () => {
  return (
    <SignupStack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="FirstName"
    >
      {/*eslint-disable-next-line react/jsx-no-useless-fragment*/}
      <SignupStack.Screen name="FirstName" component={FirstNameScreen} />
    </SignupStack.Navigator>
  );
};
