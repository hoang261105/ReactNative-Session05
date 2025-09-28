import React, { useState } from 'react'
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function LikeButton() {
  // Khởi tạo state `isLiked` với giá trị ban đầu là `false`
  const [isLiked, setIsLiked] = useState(false);

  // Hàm xử lý khi người dùng nhấn vào nút
  const handlePress = () => {
    // Đảo ngược giá trị của `isLiked` mỗi khi nhấn
    setIsLiked(!isLiked);
  };

  // Định nghĩa màu sắc và văn bản dựa trên trạng thái `isLiked`
  const buttonText = isLiked ? 'Đã thích' : 'Thích';
  const buttonColor = isLiked ? '#ccc' : '#007BFF';

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: buttonColor }]}
      onPress={handlePress}
    >
      <Text style={styles.buttonText}>{buttonText}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
    button: {
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 5,
      margin: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    buttonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: 'bold',
    },
  });