import { Button, ScrollView, Text, View } from "react-native";

import { Plant } from "@/types/types";

import PlantCard from "../components/plantCard";

import styles from "../styles/home";

const plantList: Plant[] = [
  {
    id: 1,
    name: "Monstera",
    location: "Bedroom window",
    wateringFrequency: 5,
    lastWatered: new Date(2026, 12, 19),
  },
  {
    id: 2,
    name: "Snake Plant",
    location: "Living room",
    wateringFrequency: 7,
    lastWatered: new Date(2026, 12, 15),
  },
  {
    id: 3,
    name: "Rubber Tree",
    location: "Office",
    wateringFrequency: 10,
    lastWatered: new Date(2026, 12, 10),
  },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>🌱 Plant Diary</Text>
        <Text style={styles.subtitle}>Keep your plants happy and healthy.</Text>
      </View>

      <Text style={styles.sectionTitle}>My Plants</Text>

      <ScrollView style={styles.plantList}>
        {plantList.map((plant) => (
          <PlantCard
            key={plant.id}
            id={plant.id}
            name={plant.name}
            location={plant.location}
            wateringFrequency={plant.wateringFrequency}
            lastWatered={plant.lastWatered}
          />
        ))}
      </ScrollView>

      <View style={styles.addButton}>
        <Button
          title="+ Add a plant"
          color="#39734D"
          onPress={() => console.log("Add plant - TODO")}
        />
      </View>
    </View>
  );
}
