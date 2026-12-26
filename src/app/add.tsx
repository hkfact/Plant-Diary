import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
} from "react-native";

import { usePlants } from "@/context/PlantsContext";
import styles from "@/styles/add";

export default function AddPlantScreen() {
  const { addPlant } = usePlants();
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [wateringFrequency, setWateringFrequency] = useState("");
  const [error, setError] = useState("");

  function submitPlant() {
    const frequency = Number(wateringFrequency);
    if (
      !name.trim() ||
      !location.trim() ||
      !Number.isFinite(frequency) ||
      frequency <= 0
    ) {
      setError(
        "Enter a plant name, location, and a watering interval greater than zero.",
      );
      return;
    }

    addPlant({
      name: name.trim(),
      location: location.trim(),
      wateringFrequency: frequency,
      lastWatered: new Date(),
    });
    router.replace("/");
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.title}>Add a plant</Text>
      <TextInput
        style={styles.input}
        placeholder="Plant name"
        value={name}
        onChangeText={setName}
        accessibilityLabel="Plant name"
      />
      <TextInput
        style={styles.input}
        placeholder="Location"
        value={location}
        onChangeText={setLocation}
        accessibilityLabel="Plant location"
      />
      <TextInput
        style={styles.input}
        placeholder="Water every (days)"
        value={wateringFrequency}
        onChangeText={setWateringFrequency}
        keyboardType="number-pad"
        accessibilityLabel="Watering interval in days"
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable
        style={styles.button}
        onPress={submitPlant}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>Add plant</Text>
      </Pressable>
      <Pressable
        style={styles.cancelButton}
        onPress={() => router.back()}
        accessibilityRole="button"
      >
        <Text style={styles.cancelText}>Cancel</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}
