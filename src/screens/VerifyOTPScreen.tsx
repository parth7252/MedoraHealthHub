import React, { useRef, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { GradientButton } from '../components/GradientButton';
import { Colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'VerifyOTP'>;

export default function VerifyOTPScreen({ navigation, route }: Props) {
  const { contact } = route.params;
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputs = useRef<(TextInput | null)[]>([]);

  const handleChange = (text: string, idx: number) => {
    const newOtp = [...otp];
    newOtp[idx] = text;
    setOtp(newOtp);
    if (text && idx < 5) inputs.current[idx + 1]?.focus();
  };

  const maskedContact = contact.length > 4
    ? contact.substring(0, 2) + '***' + contact.substring(contact.length - 10)
    : contact;

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
        <Text style={styles.backText}>←</Text>
      </TouchableOpacity>

      <Text style={styles.logoIcon}>💙</Text>
      <Text style={styles.heading}>Verification{'\n'}Code</Text>
      <Text style={styles.sub}>
        We've sent an 8-digit code to{' '}
        <Text style={styles.highlight}>{maskedContact}</Text>
      </Text>

      <Text style={styles.label}>Enter Code</Text>
      <View style={styles.otpRow}>
        {otp.map((digit, i) => (
          <TextInput
            key={i}
            ref={el => { inputs.current[i] = el; }}
            style={[styles.otpBox, digit ? styles.otpBoxFilled : null]}
            maxLength={1}
            keyboardType="number-pad"
            value={digit}
            onChangeText={text => handleChange(text, i)}
            textAlign="center"
          />
        ))}
      </View>

      <View style={styles.resendRow}>
        <View style={styles.dot} />
        <Text style={styles.resendText}>Resend code in <Text style={styles.timer}>0:58</Text></Text>
      </View>

      <GradientButton title="Verify" onPress={() => navigation.navigate('CompleteProfile')} style={styles.btn} />

      <TouchableOpacity style={styles.altRow}>
        <Text style={styles.altText}>Didn't receive the code? </Text>
        <Text style={styles.altLink}>Try a different method</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white, paddingHorizontal: 28, paddingTop: 56 },
  back:      { marginBottom: 24 },
  backText:  { fontSize: 22, color: Colors.textPrimary },
  logoIcon:  { fontSize: 36, marginBottom: 16 },
  heading:   { fontSize: 30, fontWeight: '800', color: Colors.textPrimary, lineHeight: 38 },
  sub:       { fontSize: 14, color: Colors.textSecondary, marginTop: 10, marginBottom: 28, lineHeight: 22 },
  highlight: { color: Colors.primary, fontWeight: '600' },
  label:     { fontSize: 13, fontWeight: '600', color: Colors.textPrimary, marginBottom: 14 },
  otpRow:    { flexDirection: 'row', gap: 10, marginBottom: 20 },
  otpBox:    { flex: 1, height: 52, borderRadius: 10, borderWidth: 1.5, borderColor: Colors.inputBorder, backgroundColor: Colors.inputBg, fontSize: 20, fontWeight: '700', color: Colors.textPrimary },
  otpBoxFilled: { borderColor: Colors.primary, backgroundColor: '#EBF7FA' },
  resendRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 28 },
  dot:       { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.primary, marginRight: 8 },
  resendText:{ fontSize: 13, color: Colors.textSecondary },
  timer:     { color: Colors.primary, fontWeight: '600' },
  btn:       {},
  altRow:    { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  altText:   { fontSize: 13, color: Colors.textSecondary },
  altLink:   { fontSize: 13, color: Colors.link, fontWeight: '600' },
});