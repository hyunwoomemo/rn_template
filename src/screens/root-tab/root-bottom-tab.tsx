import { createNativeBottomTabNavigator } from '@react-navigation/bottom-tabs/unstable';

import React from 'react';
import HomeScreen from './src/home-screen';

const BottomTab = createNativeBottomTabNavigator();

const RootBottomTab = () => {
  return(
    <BottomTab.Navigator screenOptions={{headerShown: false}}>
      <BottomTab.Screen name='Home' component={HomeScreen}/>
    </BottomTab.Navigator>
  )
}

export default RootBottomTab