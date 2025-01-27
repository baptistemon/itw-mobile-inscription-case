import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AddressScreen } from 'src/app/navigation/signup/AddressScreen';
import { EmailScreen } from 'src/app/navigation/signup/EmailScreen';
import { FirstNameScreen } from 'src/app/navigation/signup/FirstNameScreen';
import { LastNameScreen } from 'src/app/navigation/signup/LastNameScreen';
import { PhoneNumberScreen } from 'src/app/navigation/signup/PhoneNumberScreen';
import { SummaryScreen } from 'src/app/navigation/signup/SummaryScreen';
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
      <SignupStack.Screen name="Email" component={EmailScreen} />
      <SignupStack.Screen name="PhoneNumber" component={PhoneNumberScreen} />
      <SignupStack.Screen name="Address" component={AddressScreen} />
      <SignupStack.Screen name="Summary" component={SummaryScreen} />
    </SignupStack.Navigator>
  );
};
