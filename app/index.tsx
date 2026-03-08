import { useState } from "react";
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from "react-native";

type Message = {
  id: string;
  text: string;
};

export default function ChatScreen() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  
  function handleSend() {
    if (!input.trim()) return;

    const newMessage = {
      id: Date.now().toString(),
      text: input
    };

    setMessages(prev => [...prev, newMessage]);
    setInput("");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Chat</Text>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.message}>
            <Text>{item.text}</Text>
          </View>
        )}
      />
      <View style={styles.inputContainer}>
        <TextInput style={styles.input} value={input} onChangeText={setInput} placeholder="Type a message..." />
        <Pressable style={styles.button} onPress={handleSend}>
          <Text style={styles.text}>Send</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10
  },

  title: {
    marginVertical: 10,
  },

  message: {
    backgroundColor: "#eee",
    padding: 10,
    borderRadius: 8,
    marginVertical: 4
  },

  inputContainer: {
    flexDirection: "row",
    gap: 8
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10
  },

  button: {
    backgroundColor: "#000000",
    padding: 12,
    borderRadius: 8,
    justifyContent: "center"
  },

  text: {
    color: "white"
  }
});