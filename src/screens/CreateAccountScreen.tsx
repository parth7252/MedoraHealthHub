import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { GradientButton } from '../components/GradientButton';
import { Colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateAccount'>;

export default function CreateAccountScreen({ navigation }: Props) {
  const [contact, setContact] = useState('');

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
        <Text style={styles.backText}>←</Text>
      </TouchableOpacity>

      <Text style={styles.logoIcon}>💙</Text>
      <Text style={styles.heading}>Create Your{'\n'}Account</Text>
      <Text style={styles.sub}>Enter your email or phone number to get started with Health Hub</Text>

      <Text style={styles.label}>Email or Phone Number</Text>
      <View style={styles.inputRow}>
        <Text style={styles.inputIcon}>✉️</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email or phone"
          placeholderTextColor={Colors.textMuted}
          value={contact}
          onChangeText={setContact}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>
      <Text style={styles.hint}>We'll send you a verification code</Text>

      <GradientButton
        title="Continue"
        onPress={() => navigation.navigate('VerifyOTP', { contact })}
        style={styles.btn}
      />

      <Text style={styles.terms}>
        By continuing, you agree to our{' '}
        <Text style={styles.link}>Terms of Service</Text>
        {' and '}
        <Text style={styles.link}>Privacy Policy</Text>
      </Text>

      <View style={styles.loginRow}>
        <Text style={styles.loginText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.loginLink}>Login</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white, paddingHorizontal: 28, paddingTop: 56 },
  back:      { marginBottom: 24 },
  backText:  { fontSize: 22, color: Colors.textPrimary },
  logoIcon:  { fontSize: 36, marginBottom: 16 },
  heading:   { fontSize: 30, fontWeight: '800', color: Colors.textPrimary, lineHeight: 38 },
  sub:       { fontSize: 14, color: Colors.textSecondary, marginTop: 10, marginBottom: 28, lineHeight: 22 },
  label:     { fontSize: 13, fontWeight: '600', color: Colors.textPrimary, marginBottom: 8 },
  inputRow:  { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.inputBg, borderRadius: 10, borderWidth: 1, borderColor: Colors.inputBorder, paddingHorizontal: 14 },
  inputIcon: { fontSize: 16, marginRight: 10 },
  input:     { flex: 1, height: 50, fontSize: 14, color: Colors.textPrimary },
  hint:      { fontSize: 12, color: Colors.textMuted, marginTop: 6, marginBottom: 28 },
  btn:       {},
  terms:     { fontSize: 12, color: Colors.textMuted, textAlign: 'center', marginTop: 20, lineHeight: 18 },
  link:      { color: Colors.link, fontWeight: '600' },
  loginRow:  { flexDirection: 'row', justifyContent: 'center', marginTop: 16 },
  loginText: { fontSize: 14, color: Colors.textSecondary },
  loginLink: { fontSize: 14, fontWeight: '700', color: Colors.link },
});