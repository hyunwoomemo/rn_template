import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import RootBottomTab from '../root-tab/root-bottom-tab';

const Stack = createNativeStackNavigator();

const RootStack = () => {
  return(
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name='Root' component={RootBottomTab}/>
    </Stack.Navigator>
  )
}

export default RootStack