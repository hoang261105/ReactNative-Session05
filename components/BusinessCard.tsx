import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native';

interface BusinessCardProps {
    name: string;
    jobTitle: string;
    contact: string;
    image: string;
}

export default function BusinessCard({name, jobTitle, contact, image}: BusinessCardProps) {
    return (
        <View style={styles.cardContainer}>
          <Image
            style={styles.avatar}
            source={{
              uri: image,
            }}
          />
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.jobTitle}>{jobTitle}</Text>
          <Text style={styles.contact}>{contact}</Text>
        </View>
      );
}

const styles = StyleSheet.create({
    cardContainer: {
      backgroundColor: '#f8f8f8',
      borderRadius: 10,
      borderWidth: 1,
      borderColor: '#ddd',
      padding: 20,
      alignItems: 'center', 
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 5,
      elevation: 3,
      margin: 20,
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50, 
      marginBottom: 10,
      borderWidth: 2,
      borderColor: '#4CAF50',
    },
    name: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#333',
      textAlign: 'center',
      marginBottom: 5,
    },
    jobTitle: {
      fontSize: 16,
      color: '#666',
      textAlign: 'center',
      marginBottom: 5,
    },
    contact: {
      fontSize: 14,
      color: '#888',
      textAlign: 'center',
    },
  });