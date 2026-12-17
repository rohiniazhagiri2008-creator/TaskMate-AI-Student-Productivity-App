


import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

export default function MenuButton({ title, onPress, styles }) {
  return (
    <TouchableOpacity
      style={styles.menuCard}
      onPress={onPress}
    >
      <Text style={styles.menuText}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}
