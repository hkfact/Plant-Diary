import { Plant } from "@/types/types";
import { Text, View } from "react-native";
import styles from "../styles/home";

function needsWater(date: Date, frequency: number): boolean {
  const today = new Date();

  const start = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());

  const end = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());

  const difference = Math.floor((end - start) / 86400000);

  return difference >= frequency;
}

export default function PlantCard({
  name,
  location,
  wateringFrequency,
  lastWatered,
}: Plant) {
  return (
    <View style={styles.plantCard}>
      {/* PLACEHOLDER: Plant image - replace with actual photo later */}
      <View style={styles.photoPlaceholder}>
        <Text style={styles.photoText}>🌿</Text>
      </View>

      {/* PLACEHOLDER: Plant information */}
      <View style={styles.plantInfo}>
        <Text style={styles.plantName}>{name}</Text>

        <Text style={styles.plantPlace}>📍 {location}</Text>

        {/* PLACEHOLDER: Watering status */}
        {needsWater(lastWatered, wateringFrequency) ? (
          <Text style={styles.needsWater}>💧 ? "needs water"</Text>
        ) : (
          <Text style={styles.doesNotNeedWater}>💧 doesn't need water</Text>
        )}

        {/* TODO: Navigate to plant/[id].tsx */}
        <Text style={styles.viewDetails}>View details →</Text>
      </View>
    </View>
  );
}
