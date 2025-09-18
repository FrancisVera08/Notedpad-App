import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Welcome" }} />
      <Stack.Screen name="auth/login" options={{ title: "Login" }} />
      <Stack.Screen name="auth/signup" options={{ title: "Signup" }} />
      <Stack.Screen name="notes/listNotes" options={{ title: "My Notes" }} />
      <Stack.Screen name="notes/createNote" options={{ title: "Create Note" }} />
      <Stack.Screen name="notes/editNote" options={{ title: "Edit Note" }} />
    </Stack>
  );
}
