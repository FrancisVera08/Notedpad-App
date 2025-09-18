import React, { useState } from "react";
import { View, TextInput, Button } from "react-native";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function EditNote() {
  const router = useRouter();
  const { id, text } = useLocalSearchParams(); // get note id + text
  const [note, setNote] = useState(text);

  const updateNote = async () => {
    await updateDoc(doc(db, "notes", id), { text: note });
    router.back();
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        value={note}
        onChangeText={setNote}
        style={{ borderBottomWidth: 1, marginBottom: 10 }}
      />
      <Button title="Update Note" onPress={updateNote} />
    </View>
  );
}
