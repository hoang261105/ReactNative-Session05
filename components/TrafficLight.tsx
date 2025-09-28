import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

// Component con cho từng đèn
const Light = ({ color, isActive }: { color: string, isActive: boolean }) => {
  return (
    <View
      style={[
        styles.light,
        { backgroundColor: color },
        isActive ? styles.lightActive : styles.lightInactive,
      ]}
    />
  );
};

export default function TrafficLight() {
  const trafficLightColors = ['red', 'yellow', 'green'];
  const [currentColor, setCurrentColor] = useState('red');

  const handlePress = () => {
    const currentIndex = trafficLightColors.indexOf(currentColor);
    const nextIndex = (currentIndex + 1) % trafficLightColors.length;
    setCurrentColor(trafficLightColors[nextIndex]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.trafficLightContainer}>
        <Light color="red" isActive={currentColor === 'red'} />
        <Light color="yellow" isActive={currentColor === 'yellow'} />
        <Light color="green" isActive={currentColor === 'green'} />
      </View>
      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>Chuyển Đèn</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  trafficLightContainer: {
    backgroundColor: '#333',
    padding: 10,
    borderRadius: 20,
    marginBottom: 20,
  },
  light: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  lightActive: {
    opacity: 1,
  },
  lightInactive: {
    opacity: 0.2,
  },
  button: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});