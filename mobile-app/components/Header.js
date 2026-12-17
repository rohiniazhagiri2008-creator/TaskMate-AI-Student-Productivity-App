
import React from 'react';
import { View, Text } from 'react-native';

export default function Header({ styles }) {
  return (
    <View style={styles.header}>
      <Text style={styles.logo}>TaskMate</Text>
      <Text style={styles.tagline}>
        Your Smart Study Companion
      </Text>
    </View>
  );
}