import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function ColorControl({ colorName, value, onIncrease, onDecrease }: any) {
  return (
    <View style={styles.colorRow}>
    <Text style={styles.colorText}>
      {colorName}: {value}
    </Text>
    <View style={styles.buttonGroup}>
      <TouchableOpacity style={styles.button} onPress={onDecrease}>
        <Text style={styles.buttonText}>-</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={onIncrease}>
        <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>
    </View>
  </View>
  )
}

const styles = StyleSheet.create({
    colorRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 15,
    },
    colorText: {
      fontSize: 20,
      fontWeight: 'bold',
      width: 150,
    },
    buttonGroup: {
      flexDirection: 'row',
    },
    button: {
      width: 50,
      height: 50,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#e0e0e0',
      borderRadius: 25,
      marginHorizontal: 5,
    },
    buttonText: {
      fontSize: 24,
      fontWeight: 'bold',
    },
  });
  