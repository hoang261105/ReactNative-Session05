import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function Calculator() {
    const [input, setInput] = useState('0');
    const [previousValue, setPreviousValue] = useState<number | null>(null);
    const [currentOperator, setCurrentOperator] = useState<string | null>(null);
    const [isResultDisplayed, setIsResultDisplayed] = useState(false);
  
    // Xử lý khi nhấn các nút số
    const handleNumberPress = (number: number) => {
      if (isResultDisplayed) {
        setInput(String(number));
        setIsResultDisplayed(false);
      } else {
        setInput(input === '0' ? String(number) : input + number);
      }
    };
  
    // Xử lý khi nhấn các nút phép toán
    const handleOperatorPress = (operator: string) => {
      if (previousValue === null) {
        setPreviousValue(parseFloat(input));
      } else if (currentOperator) {
        // Nếu đã có phép toán trước đó, tính toán kết quả tạm thời
        const result = calculateResult();
        setPreviousValue(result);
        setInput(String(result));
      }
      setCurrentOperator(operator);
      setIsResultDisplayed(true);
    };
  
    // Hàm tính toán kết quả
    const calculateResult = () => {
      const num1 = previousValue;
      const num2 = parseFloat(input);
      let result = 0;

      if (num1 === null) return 0;

      switch (currentOperator) {
        case '+':
          result = num1 + num2;
          break;
        case '-':
          result = num1 - num2;
          break;
        case '*':
          result = num1 * num2;
          break;
        case '/':
          result = num1 / num2;
          break;
        default:
          break;
      }
      return result;
    };
  
    // Xử lý khi nhấn nút '='
    const handleEqualPress = () => {
      if (previousValue !== null && currentOperator) {
        const result = calculateResult();
        setInput(String(result));
        setPreviousValue(null);
        setCurrentOperator(null);
        setIsResultDisplayed(true);
      }
    };
  
    // Xử lý khi nhấn nút 'C' (Clear)
    const handleClearPress = () => {
      setInput('0');
      setPreviousValue(null);
      setCurrentOperator(null);
      setIsResultDisplayed(false);
    };
  
    // Hàm render các nút
    const renderButton = (label: string, onPress: () => void, isOperator = false) => (
      <TouchableOpacity
        style={[styles.button, isOperator && styles.operatorButton]}
        onPress={onPress}
      >
        <Text style={[styles.buttonText, isOperator && styles.operatorText]}>{label}</Text>
      </TouchableOpacity>
    );
  
    return (
      <View style={styles.container}>
        {/* Màn hình hiển thị */}
        <View style={styles.displayContainer}>
          <Text style={styles.displayText}>{input}</Text>
        </View>
        {/* Các nút */}
        <View style={styles.buttonsContainer}>
          <View style={styles.row}>
            {renderButton('C', handleClearPress)}
            {renderButton('/', () => handleOperatorPress('/'), true)}
          </View>
          <View style={styles.row}>
            {renderButton('7', () => handleNumberPress(7))}
            {renderButton('8', () => handleNumberPress(8))}
            {renderButton('9', () => handleNumberPress(9))}
            {renderButton('*', () => handleOperatorPress('*'), true)}
          </View>
          <View style={styles.row}>
            {renderButton('4', () => handleNumberPress(4))}
            {renderButton('5', () => handleNumberPress(5))}
            {renderButton('6', () => handleNumberPress(6))}
            {renderButton('-', () => handleOperatorPress('-'), true)}
          </View>
          <View style={styles.row}>
            {renderButton('1', () => handleNumberPress(1))}
            {renderButton('2', () => handleNumberPress(2))}
            {renderButton('3', () => handleNumberPress(3))}
            {renderButton('+', () => handleOperatorPress('+'), true)}
          </View>
          <View style={styles.row}>
            {renderButton('0', () => handleNumberPress(0))}
            {renderButton('=', handleEqualPress, true)}
          </View>
        </View>
      </View>
    );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f5f5f5',
      justifyContent: 'flex-end',
    },
    displayContainer: {
      padding: 20,
      backgroundColor: '#333',
      alignItems: 'flex-end',
    },
    displayText: {
      fontSize: 60,
      color: '#fff',
      fontFamily: 'monospace',
    },
    buttonsContainer: {
      padding: 10,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginBottom: 10,
    },
    button: {
      flex: 1,
      backgroundColor: '#e0e0e0',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 10,
      paddingVertical: 20,
      marginHorizontal: 5,
    },
    buttonText: {
      fontSize: 30,
      color: '#333',
    },
    operatorButton: {
      backgroundColor: '#ff9500',
    },
    operatorText: {
      color: '#fff',
    },
  });