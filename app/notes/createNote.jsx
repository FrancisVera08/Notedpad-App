import React, { useState } from "react";
import { View, TextInput, Button } from "react-native";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { useRouter } from "expo-router";

export default function CreateNote() {
  const router = useRouter();
  const [note, setNote] = useState("");

  const saveNote = async () => {
    if (note.trim() === "") return;
    await addDoc(collection(db, "notes"), {
      text: note,
      createdAt: serverTimestamp(),
    });
    router.back(); // go back to list
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Write a note..."
        value={note}
        onChangeText={setNote}
        style={{ borderBottomWidth: 1, marginBottom: 10 }}
      />
      <Button title="Save Note" onPress={saveNote} />
    </View>
  );
}
