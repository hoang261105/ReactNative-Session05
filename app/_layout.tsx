import BusinessCard from "@/components/BusinessCard";
import Calculator from "@/components/Calculator";
import ColorPicker from "@/components/ColorPicker";
import CounterApp from "@/components/CounterApp";
import LikeButton from "@/components/LikeButton";
import LoginForm from "@/components/LoginForm";
import TodoList from "@/components/TodoList";
import TrafficLight from "@/components/TrafficLight";
import React from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View>
            <Text>Bài 1</Text>
            <BusinessCard
              name="Hoàng"
              jobTitle="Lập trình viên React Native"
              contact="Email: hoang@example.com"
              image="https://bayotech.vn/wp-content/uploads/2025/04/anh-avatar-dep-cho-con-trai-2.jpg"
            />
          </View>

          <View>
            <Text>Bài 2</Text>
            <BusinessCard
              name="Phanh"
              jobTitle="Lập trình C"
              contact="Email: phanh@example.com"
              image="https://aiwina.vn/wp-content/uploads/2025/06/hinh-anh-avatar-ca-tinh-nu-13.jpg"
            />
            <BusinessCard
              name="Dương"
              jobTitle="Lập trình Java"
              contact="Email: duong@example.com"
              image="https://marketplace.canva.com/b0LFw/MAFW8jb0LFw/1/tl/canva-boy-avatar-illustration-set-collection-MAFW8jb0LFw.png"
            />
          </View>

          <View>
            <Text>Bài 3</Text>
            <CounterApp />
          </View>

          <View>
            <Text>Bài 4</Text>
            <LikeButton />
          </View>

          <View>
            <Text>Bài 5</Text>
            <LoginForm />
          </View>

          <View>
            <Text>Bài 6 + 7</Text>
            <TodoList />
          </View>

          <View>
            <Text>Bài 8</Text>
            <Calculator />
          </View>

          <View>
            <Text>Bài 9</Text>
            <TrafficLight />
          </View>

          <View>
            <Text>Bài 10</Text>
            <ColorPicker />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
