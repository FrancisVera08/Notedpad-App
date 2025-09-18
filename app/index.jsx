import React from "react";
import { View, Button, Text } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>📒 Welcome to Notepad App</Text>
      <Button title="Login" onPress={() => router.push("/auth/login")} />
      <Button title="Signup" onPress={() => router.push("/auth/signup")} />
    </View>
  );
}
