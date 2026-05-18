import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { GradientButton } from '../components/GradientButton';
import { Colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'CompleteProfile'>;

export default function CompleteProfileScreen({ navigation }: Props) {
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [emergency, setEmergency] = useState('');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back}>
        <Text style={styles.backText}>←</Text>
      </TouchableOpacity>

      <View style={styles.logoRow}>
        <Text style={styles.logoIcon}>💙</Text>
        <Text style={styles.logoText}>Medora</Text>
      </View>

      <Text style={styles.heading}>Complete Your Profile</Text>
      <Text style={styles.sub}>Help us personalize your healthcare experience</Text>

      {/* Avatar */}
      <View style={styles.avatarWrap}>
        <View style={styles.avatar}><Text style={styles.avatarIcon}>👤</Text></View>
        <View style={styles.cameraBtn}><Text style={styles.cameraIcon}>📷</Text></View>
      </View>
      <Text style={styles.avatarLabel}>Upload profile picture</Text>

      <Text style={styles.sectionTitle}>PERSONAL INFORMATION</Text>

      <Text style={styles.label}>Full Name</Text>
      <View style={styles.inputRow}>
        <Text style={styles.inputIcon}>👤</Text>
        <TextInput style={styles.input} placeholder="Enter your full name" placeholderTextColor={Colors.textMuted} value={fullName} onChangeText={setFullName} />
      </View>

      <View style={styles.row}>
        <View style={styles.half}>
          <Text style={styles.label}>Age</Text>
          <View style={styles.inputRow}>
            <Text style={styles.inputIcon}>🎂</Text>
            <TextInput style={styles.input} placeholder="Age" placeholderTextColor={Colors.textMuted} value={age} onChangeText={setAge} keyboardType="number-pad" />
          </View>
        </View>
        <View style={styles.half}>
          <Text style={styles.label}>Gender</Text>
          <View style={styles.inputRow}>
            <Text style={styles.inputIcon}>✏️</Text>
            <TextInput style={styles.input} placeholder="Select" placeholderTextColor={Colors.textMuted} />
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>CONTACT INFORMATION</Text>

      <Text style={styles.label}>Phone Number</Text>
      <View style={styles.inputRow}>
        <Text style={styles.inputIcon}>📞</Text>
        <TextInput style={styles.input} placeholder="+1 (555) 000-0000" placeholderTextColor={Colors.textMuted} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
      </View>

      <Text style={styles.label}>Email Address</Text>
      <View style={styles.inputRow}>
        <Text style={styles.inputIcon}>✉️</Text>
        <TextInput style={styles.input} placeholder="your.email@example.com" placeholderTextColor={Colors.textMuted} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      </View>

      <Text style={styles.label}>Emergency Contact</Text>
      <View style={styles.inputRow}>
        <Text style={styles.inputIcon}>📞</Text>
        <TextInput style={styles.input} placeholder="+1 (555) 000-0000" placeholderTextColor={Colors.textMuted} value={emergency} onChangeText={setEmergency} keyboardType="phone-pad" />
      </View>
      <Text style={styles.hint}>Person to contact in case of emergency</Text>

      <GradientButton title="Continue" onPress={() => navigation.navigate('Home')} style={styles.btn} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: Colors.white },
  content:      { paddingHorizontal: 24, paddingTop: 52, paddingBottom: 40 },
  back:         { marginBottom: 16 },
  backText:     { fontSize: 22, color: Colors.textPrimary },
  logoRow:      { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  logoIcon:     { fontSize: 22, marginRight: 6 },
  logoText:     { fontSize: 17, fontWeight: '800', color: Colors.primary },
  heading:      { fontSize: 24, fontWeight: '800', color: Colors.textPrimary },
  sub:          { fontSize: 13, color: Colors.textSecondary, marginTop: 4, marginBottom: 20 },
  avatarWrap:   { alignSelf: 'center', marginBottom: 6, position: 'relative' },
  avatar:       { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.inputBg, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.inputBorder },
  avatarIcon:   { fontSize: 36 },
  cameraBtn:    { position: 'absolute', bottom: 0, right: 0, backgroundColor: Colors.primary, borderRadius: 12, width: 24, height: 24, alignItems: 'center', justifyContent: 'center' },
  cameraIcon:   { fontSize: 12 },
  avatarLabel:  { textAlign: 'center', fontSize: 12, color: Colors.textMuted, marginBottom: 20 },
  sectionTitle: { fontSize: 11, fontWeight: '700', color: Colors.textMuted, letterSpacing: 0.8, marginTop: 8, marginBottom: 12 },
  label:        { fontSize: 13, fontWeight: '600', color: Colors.textPrimary, marginBottom: 6 },
  inputRow:     { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.inputBg, borderRadius: 10, borderWidth: 1, borderColor: Colors.inputBorder, paddingHorizontal: 12, marginBottom: 14 },
  inputIcon:    { fontSize: 15, marginRight: 10 },
  input:        { flex: 1, height: 46, fontSize: 14, color: Colors.textPrimary },
  row:          { flexDirection: 'row', gap: 12 },
  half:         { flex: 1 },
  hint:         { fontSize: 11, color: Colors.textMuted, marginTop: -10, marginBottom: 14 },
  btn:          { marginTop: 8 },
});