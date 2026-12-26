import { Link } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";

import { usePlants } from "@/context/PlantsContext";

import PlantCard from "../components/plantCard";
import styles from "../styles/home";

export default function HomeScreen() {
  const { plants, loaded } = usePlants();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>🌱 Plant Diary</Text>
        <Text style={styles.subtitle}>Keep your plants happy and healthy.</Text>
      </View>

      <Text style={styles.sectionTitle}>My Plants</Text>

      <ScrollView style={styles.plantList}>
        {!loaded ? (
          <Text>Loading your plants...</Text>
        ) : (
          plants.map((plant) => (
            <PlantCard
              key={plant.id}
              id={plant.id}
              name={plant.name}
              location={plant.location}
              wateringFrequency={plant.wateringFrequency}
              lastWatered={plant.lastWatered}
            />
          ))
        )}
      </ScrollView>

      <View style={styles.addButton}>
        <Link href="/add" asChild>
          <Pressable accessibilityRole="button">
            <Text style={styles.addButtonText}>+ Add a plant</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}
