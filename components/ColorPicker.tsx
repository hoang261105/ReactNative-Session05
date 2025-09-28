import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ColorControl from './ColorControl';

export default function ColorPicker() {
  const [red, setRed] = useState(0);
  const [green, setGreen] = useState(0);
  const [blue, setBlue] = useState(0);

  const handleColorChange = (color: string, value: number) => {
    const newValue = Math.max(0, Math.min(255, value));
    
    switch (color) {
      case 'red': setRed(newValue); break;
      case 'green': setGreen(newValue); break;
      case 'blue': setBlue(newValue); break;
      default: break;
    }
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.previewArea,
          { backgroundColor: `rgb(${red}, ${green}, ${blue})` },
        ]}
      />
      <View style={styles.controlsContainer}>
        <ColorControl
          colorName="Red"
          value={red}
          onIncrease={() => handleColorChange('red', red + 10)}
          onDecrease={() => handleColorChange('red', red - 10)}
        />
        <ColorControl
          colorName="Green"
          value={green}
          onIncrease={() => handleColorChange('green', green + 10)}
          onDecrease={() => handleColorChange('green', green - 10)}
        />
        <ColorControl
          colorName="Blue"
          value={blue}
          onIncrease={() => handleColorChange('blue', blue + 10)}
          onDecrease={() => handleColorChange('blue', blue - 10)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewArea: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  controlsContainer: {
    width: '100%',
  },
});