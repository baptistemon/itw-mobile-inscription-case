import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import type { SignupStackParamList } from 'src/app/navigation/SignupStackParamList';

const SignupStack = createNativeStackNavigator<SignupStackParamList>();

export const SignupNavigator = () => {
  return (
    <SignupStack.Navigator screenOptions={{ headerShown: false }}>
      {/*eslint-disable-next-line react/jsx-no-useless-fragment*/}
      <React.Fragment />
    </SignupStack.Navigator>
  );
};
