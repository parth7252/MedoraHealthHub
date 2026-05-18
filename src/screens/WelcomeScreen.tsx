import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {RootStackParamList} from '../navigation/AppNavigator';
import {GradientButton} from '../components/GradientButton';
import {Colors} from '../theme/colors';
import MedoraWelcome from '../assets/medora_welcome_page.svg';  

const {width} = Dimensions.get('window');

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export default function WelcomeScreen({navigation}: Props) {
  return (
    <View style={styles.container}>

      <MedoraWelcome
        width={width * 0.65}
        height={width * 0.65}
        style={styles.headerSvg}
      />

      <View style={styles.grid}>
        {['🩺', '📋', '💊', '❤️'].map((icon, i) => (
          <View
            key={i}
            style={[
              styles.gridCell,
              {backgroundColor: i % 2 === 0 ? '#D6F0F5' : '#E8F5EE'},
            ]}>
            <Text style={styles.gridIcon}>{icon}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.headline}>Your Health,{'\n'}Our Priority</Text>
      <Text style={styles.body}>
        Manage your health records, book appointments, and connect with
        healthcare professionals seamlessly.
      </Text>

      <GradientButton
        title="Sign Up"
        onPress={() => navigation.navigate('CreateAccount')}
        style={styles.btn}
      />

      <TouchableOpacity
        onPress={() => navigation.navigate('Login')}
        style={styles.loginBtn}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <Text style={styles.terms}>
        By continuing, you agree to our Terms of Service and Privacy Policy
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: 28,
  },
  headerSvg: {
    alignSelf: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 28,
    borderRadius: 16,
    overflow: 'hidden',
  },
  gridCell: {
    width: '47%',
    height: 110,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridIcon: {
    fontSize: 40,
  },
  headline: {
    fontSize: 30,
    fontWeight: '800',
    color: Colors.textPrimary,
    lineHeight: 38,
  },
  body: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 10,
    lineHeight: 22,
  },
  btn: {
    marginTop: 28,
  },
  loginBtn: {
    marginTop: 14,
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
  },
  loginText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  terms: {
    fontSize: 11,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 16,
  },
});