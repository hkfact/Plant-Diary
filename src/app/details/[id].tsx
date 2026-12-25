import { Link, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import { getPlantById, updatePlantLastWatered } from "@/data/plants";
import styles from "@/styles/details";

function needsWater(date: Date, frequency: number): boolean {
  const today = new Date();

  const lastWatered = Date.UTC(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );
  const currentDate = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const daysPassed = Math.floor((currentDate - lastWatered) / 86400000);

  return daysPassed >= frequency;
}

export default function DetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const initialPlant = getPlantById(id);

  const [plant, setPlant] = useState(initialPlant);

  if (!plant) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Link href="/" asChild>
            <Pressable style={styles.backButton}>
              <Text style={styles.backButtonText}>← Back</Text>
            </Pressable>
          </Link>
        </View>

        <View style={styles.emptyCard}>
          <Text style={styles.emptyEmoji}>🌱</Text>
          <Text style={styles.emptyTitle}>Plant not found</Text>
        </View>
      </View>
    );
  }

  const isDue = needsWater(plant.lastWatered, plant.wateringFrequency);

  const formattedDate = plant.lastWatered.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  function waterPlant() {
    if (!plant) return;

    const now = new Date();

    updatePlantLastWatered(plant.id, now);

    setPlant({
      ...plant,
      lastWatered: now,
    });
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Link href="/" asChild>
          <Pressable style={styles.backButton}>
            <Text style={styles.backButtonText}>← Back</Text>
          </Pressable>
        </Link>

        <Text style={styles.screenTitle}>Plant Details</Text>
      </View>

      <View style={styles.photoCard}>
        <Text style={styles.photoEmoji}>🌿</Text>
      </View>

      <View style={styles.detailsCard}>
        <Text style={styles.plantName}>{plant.name}</Text>

        <View
          style={[
            styles.statusBadge,
            isDue ? styles.needsWaterBadge : styles.healthyBadge,
          ]}
        >
          <Text
            style={[
              styles.statusText,
              isDue ? styles.needsWaterText : styles.healthyText,
            ]}
          >
            {isDue ? "💧 Needs water" : "💧 Watered recently"}
          </Text>
        </View>

        <View style={styles.detailsSection}>
          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>📍</Text>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Location</Text>
              <Text style={styles.detailValue}>{plant.location}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>🗓️</Text>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Watering frequency</Text>
              <Text style={styles.detailValue}>
                Every {plant.wateringFrequency} days
              </Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>💧</Text>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Last watered</Text>
              <Text style={styles.detailValue}>{formattedDate}</Text>
            </View>
          </View>
        </View>

        <Pressable
          style={styles.waterButton}
          onPress={waterPlant}
          accessibilityRole="button"
          accessibilityLabel={`Mark ${plant.name} as watered`}
        >
          <Text style={styles.waterButtonText}>💧 Mark as watered</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
