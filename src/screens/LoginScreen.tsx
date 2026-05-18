import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { GradientButton } from '../components/GradientButton';
import { Colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
        <Text style={styles.backText}>←</Text>
      </TouchableOpacity>

      <View style={styles.logoRow}>
        <Text style={styles.logoIcon}>💙</Text>
        <Text style={styles.logoText}>Medora</Text>
      </View>

      <Text style={styles.heading}>Welcome Back</Text>
      <Text style={styles.sub}>Sign in to continue</Text>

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

      <Text style={styles.label}>Password</Text>
      <View style={styles.inputRow}>
        <Text style={styles.inputIcon}>🔒</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          placeholderTextColor={Colors.textMuted}
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPass}
        />
        <TouchableOpacity onPress={() => setShowPass(!showPass)}>
          <Text style={styles.eyeIcon}>{showPass ? '🙈' : '👁️'}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.forgotRow}>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </TouchableOpacity>

      <GradientButton title="Login" onPress={() => navigation.navigate('Home')} style={styles.btn} />

      <View style={styles.signupRow}>
        <Text style={styles.signupText}>Don't have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('CreateAccount')}>
          <Text style={styles.signupLink}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white, paddingHorizontal: 28, paddingTop: 56 },
  back:      { marginBottom: 20 },
  backText:  { fontSize: 22, color: Colors.textPrimary },
  logoRow:   { flexDirection: 'row', alignItems: 'center', marginBottom: 28 },
  logoIcon:  { fontSize: 26, marginRight: 8 },
  logoText:  { fontSize: 20, fontWeight: '800', color: Colors.primary },
  heading:   { fontSize: 26, fontWeight: '800', color: Colors.textPrimary },
  sub:       { fontSize: 14, color: Colors.textSecondary, marginTop: 4, marginBottom: 28 },
  label:     { fontSize: 13, fontWeight: '600', color: Colors.textPrimary, marginBottom: 8 },
  inputRow:  { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.inputBg, borderRadius: 10, borderWidth: 1, borderColor: Colors.inputBorder, paddingHorizontal: 14, marginBottom: 16 },
  inputIcon: { fontSize: 16, marginRight: 10 },
  input:     { flex: 1, height: 50, fontSize: 14, color: Colors.textPrimary },
  eyeIcon:   { fontSize: 18, paddingLeft: 8 },
  forgotRow: { alignItems: 'flex-end', marginBottom: 24 },
  forgot:    { fontSize: 13, fontWeight: '600', color: Colors.link },
  btn:       {},
  signupRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  signupText:{ fontSize: 14, color: Colors.textSecondary },
  signupLink:{ fontSize: 14, fontWeight: '700', color: Colors.link },
});