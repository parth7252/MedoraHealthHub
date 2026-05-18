import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../theme/colors';

export default function HomeDashboardScreen() {
  const cards = [
    { icon: '🩺', label: 'My Records', color: '#EBF7FA' },
    { icon: '📅', label: 'Appointments', color: '#E8F5EE' },
    { icon: '💊', label: 'Medications', color: '#FFF3E0' },
    { icon: '❤️', label: 'Health Score', color: '#FCE4EC' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <LinearGradient colors={[Colors.gradientStart, Colors.gradientEnd]} style={styles.header}>
        <Text style={styles.greeting}>Good Morning 👋</Text>
        <Text style={styles.name}>Welcome to Medora</Text>
        <Text style={styles.tagline}>Your health companion is ready</Text>
      </LinearGradient>

      <Text style={styles.sectionTitle}>Quick Access</Text>
      <View style={styles.grid}>
        {cards.map((card, i) => (
          <TouchableOpacity key={i} style={[styles.card, { backgroundColor: card.color }]}>
            <Text style={styles.cardIcon}>{card.icon}</Text>
            <Text style={styles.cardLabel}>{card.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Upcoming Appointment</Text>
      <View style={styles.apptCard}>
        <Text style={styles.apptIcon}>🩺</Text>
        <View style={styles.apptInfo}>
          <Text style={styles.apptName}>Dr. Sarah Johnson</Text>
          <Text style={styles.apptDetails}>General Checkup · Tomorrow, 10:00 AM</Text>
        </View>
        <TouchableOpacity style={styles.apptBtn}>
          <Text style={styles.apptBtnText}>View</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: Colors.surface },
  content:      { paddingBottom: 40 },
  header:       { paddingTop: 60, paddingBottom: 32, paddingHorizontal: 28, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  greeting:     { fontSize: 14, color: 'rgba(255,255,255,0.85)', fontWeight: '500' },
  name:         { fontSize: 26, fontWeight: '800', color: Colors.white, marginTop: 4 },
  tagline:      { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginHorizontal: 24, marginTop: 28, marginBottom: 14 },
  grid:         { flexDirection: 'row', flexWrap: 'wrap', gap: 12, paddingHorizontal: 24 },
  card:         { width: '47%', padding: 20, borderRadius: 16, alignItems: 'center' },
  cardIcon:     { fontSize: 34, marginBottom: 10 },
  cardLabel:    { fontSize: 13, fontWeight: '600', color: Colors.textPrimary },
  apptCard:     { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white, marginHorizontal: 24, borderRadius: 16, padding: 16, shadowColor: '#000', shadowOpacity: 0.06, shadowOffset: { width: 0, height: 2 }, shadowRadius: 8, elevation: 3 },
  apptIcon:     { fontSize: 30, marginRight: 14 },
  apptInfo:     { flex: 1 },
  apptName:     { fontSize: 15, fontWeight: '700', color: Colors.textPrimary },
  apptDetails:  { fontSize: 12, color: Colors.textSecondary, marginTop: 3 },
  apptBtn:      { backgroundColor: Colors.primary, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  apptBtnText:  { color: Colors.white, fontSize: 13, fontWeight: '600' },
});