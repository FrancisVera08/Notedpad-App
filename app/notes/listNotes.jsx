import React, { useEffect, useState } from "react";
import { View, Text, Button, FlatList, TouchableOpacity } from "react-native";
import { collection, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { useRouter } from "expo-router";

export default function ListNotes() {
  const router = useRouter();
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "notes"), (snapshot) => {
      setNotes(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return unsubscribe;
  }, []);

  const deleteNote = async (id) => {
    await deleteDoc(doc(db, "notes", id));
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button title="Create Note" onPress={() => router.push("/notes/createNote")} />
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/notes/editNote",
                params: { id: item.id, text: item.text },
              })
            }
          >
            <View style={{ padding: 10, borderBottomWidth: 1 }}>
              <Text>{item.text}</Text>
              <Button title="Delete" onPress={() => deleteNote(item.id)} />
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
