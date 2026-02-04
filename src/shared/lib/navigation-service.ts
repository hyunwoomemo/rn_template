import { createNavigationContainerRef, ParamListBase } from '@react-navigation/native';
import { Alert } from 'react-native';

export const navigationRef = createNavigationContainerRef<ParamListBase>();

export const navigate = (name: string, params?: object) => {

  if (navigationRef.isReady()) {
    navigationRef.navigate(name, params)
  }
}
export const goBack = () => {

  if (navigationRef.isReady()) {

    if (navigationRef.canGoBack()) {
      navigationRef.goBack();
    } else {

      Alert.alert('알림', '뒤로가기 불가', [{
        onPress: () => 
          navigationRef.navigate('Root'),
        text: '확인'

      }])

    }

  }

}