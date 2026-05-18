import React, {useEffect} from 'react';
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';

import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {RootStackParamList} from '../navigation/AppNavigator';

const {width} = Dimensions.get('window');

type Props = NativeStackScreenProps<
  RootStackParamList,
  'Splash'
>;

export default function SplashScreen({
  navigation,
}: Props) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Welcome');
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <LinearGradient
      colors={['#E8F4F8', '#D6F0F5']}
      style={styles.container}
    >
      

      <View style={styles.center}>
        <Image
          source={require('../assets/medora_logo.png')}
          style={styles.logo}
          resizeMode="contain"
          fadeDuration={0}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  center: {
  position: 'absolute',
  alignItems: 'center',
  justifyContent: 'center',
},

logo: {
  width: width * 0.65,
  height: width * 0.65,
},
});