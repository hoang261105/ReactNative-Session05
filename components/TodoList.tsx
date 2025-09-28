import React, { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";
import TodoItem from "./TodoItem";

interface TodoTask {
  id: number;
  name: string;
}

export default function TodoList() {
  const [tasks, setTasks] = useState<TodoTask[]>([
    {
      id: 1,
      name: "Update API Login",
    },
    {
      id: 2,
      name: "Update API Register",
    },
  ]);

  const [inputValue, setInputValue] = useState<string>("");

  const handleSubmit = () => {
    const newTask: TodoTask = {
      id: Math.ceil(Math.random() * 1000000),
      name: inputValue,
    };

    // Cập nhật state có giá trị là 1 mảng
    setTasks([...tasks, newTask]);
    setInputValue("");

    Alert.alert("Thành công", "Thêm công việc thành công");
  };

  const handleDelete = (id: number) => {
    // Lọc ra những công việc có id khác với id của công việc cần xóa
    const newTasks = tasks.filter((task) => task.id !== id);
    setTasks(newTasks);

    Alert.alert("Thành công", "Xóa công việc thành công!");
  };

  return (
    <View>
      <View style={styles.formContainer}>
        <TextInput
          onChangeText={(value) => setInputValue(value)}
          value={inputValue}
          style={styles.textInput}
          placeholder="Nhập công việc mới..."
        />
        <Button onPress={handleSubmit} title="Thêm" />
      </View>

      <View style={styles.taskList}>
        {tasks.map((task) => (
          <TodoItem key={task.id} task={task} onDelete={handleDelete}/>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  formContainer: {
    flexDirection: "row",
    margin: 20,
    gap: 10,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#dadada",
    flex: 1,
  },
  taskList: {
    marginHorizontal: 20,
    gap: 16,
  },
  taskItem: {
    borderWidth: 1,
    borderBlockColor: "#dadada",
    padding: 12,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  taskName: {},
  Button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
});
