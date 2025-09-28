import React from 'react'
import { Button, StyleSheet, Text, View } from 'react-native'

interface TodoTask {
  id: number;
  name: string;
}

interface TodoItemProps {
    key: number;
    task: TodoTask;
    onDelete: (id: number) => void;
}

export default function TodoItem({key, task, onDelete}: TodoItemProps) {
  return (
    <View style={styles.taskItem}>
            <Text>{task.name}</Text>
            <View>
              <Button title="Xóa" color={"red"} onPress={() => onDelete(task.id)} />
            </View>
          </View>
  )
}

const styles = StyleSheet.create({
    taskItem: {
        borderWidth: 1,
        borderBlockColor: "#dadada",
        padding: 12,
        borderRadius: 8,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }
})