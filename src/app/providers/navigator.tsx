import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { navigationRef } from '../../shared/lib';


const Navigator = ({children}: {children:React.ReactNode}) => {
  return (
    <NavigationContainer ref={navigationRef}>
      {children}
    </NavigationContainer>
  )
}

export default Navigator