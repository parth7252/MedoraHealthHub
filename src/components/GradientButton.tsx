import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../theme/colors';

interface Props {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
}

export const GradientButton: React.FC<Props> = ({ title, onPress, style }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={style}>
    <LinearGradient
      colors={[Colors.gradientStart, Colors.gradientEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.gradient}
    >
      <Text style={styles.text}>{title}  →</Text>
    </LinearGradient>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  gradient: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  text: { color: '#fff', fontSize: 16, fontWeight: '700', letterSpacing: 0.3 },
});