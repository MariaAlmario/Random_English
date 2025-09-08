import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import * as Speech from "expo-speech";

// 📌 Lista local de palabras/frases con su descripción y pronunciación
const words = [
  {
    word: "Apple",
    description: "A round fruit with red, green, or yellow skin.",
    pronunciation: "apple",
  },
  {
    word: "Sunshine",
    description: "The light and warmth that comes from the sun.",
    pronunciation: "sunshine",
  },
  {
    word: "Journey",
    description: "The act of traveling from one place to another.",
    pronunciation: "journey",
  },
  {
    word: "Knowledge",
    description: "Information and skills acquired through experience or education.",
    pronunciation: "knowledge",
  },
  {
    word: "Friendship",
    description: "A close and trusting relationship between two people.",
    pronunciation: "friendship",
  },
  {
    word: "Courage",
    description: "The ability to face fear, pain, or difficulty with bravery.",
    pronunciation: "courage",
  },
  {
    word: "Harmony",
    description: "A pleasing arrangement of parts, often used to describe music or relationships.",
    pronunciation: "harmony",
  },
  {
    word: "Wisdom",
    description: "The quality of having knowledge and good judgment.",
    pronunciation: "wisdom",
  },
  {
    word: "Dream big",
    description: "To have ambitious goals and aspirations for the future.",
    pronunciation: "dream big",
  },
  {
    word: "Never give up",
    description: "A phrase that encourages persistence despite difficulties.",
    pronunciation: "never give up",
  },
  {
    word: "Gratitude",
    description: "A feeling of thankfulness and appreciation.",
    pronunciation: "gratitude",
  },
  {
    word: "Adventure",
    description: "An exciting or unusual experience.",
    pronunciation: "adventure",
  },
  {
    word: "Teamwork",
    description: "The combined effort of a group to achieve a common goal.",
    pronunciation: "teamwork",
  },
  {
    word: "Hope",
    description: "A feeling of expectation and desire for a certain thing to happen.",
    pronunciation: "hope",
  },
  {
    word: "Patience",
    description: "The ability to stay calm and not get upset when waiting or facing difficulties.",
    pronunciation: "patience",
  },
];

export default function App() {
  const [wordData, setWordData] = useState({});

  // Generar una palabra al iniciar la app
  useEffect(() => {
    generateWord();
  }, []);

  // Función para generar una palabra/frase aleatoria
  const generateWord = () => {
    const randomIndex = Math.floor(Math.random() * words.length);
    setWordData(words[randomIndex]);
  };

  // Función para reproducir pronunciación
  const speakWord = () => {
    if (wordData.word) {
      Speech.speak(wordData.word, { language: "en" });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Word Generator</Text>

      <Text style={styles.word}>{wordData.word}</Text>
      <Text style={styles.description}>{wordData.description}</Text>

      <TouchableOpacity style={styles.button} onPress={speakWord}>
        <Text style={styles.buttonText}>🔊 Pronunciation</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={generateWord}>
        <Text style={styles.buttonText}>🔄 New Word</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f4f7",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  word: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#2a9d8f",
    marginBottom: 10,
  },
  description: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 30,
    color: "#555",
  },
  button: {
    backgroundColor: "#264653",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginVertical: 8,
  },
  buttonText: {
    fontSize: 16,
    color: "#fff",
  },
});
