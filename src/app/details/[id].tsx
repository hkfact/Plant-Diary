import { Link, router, useLocalSearchParams } from "expo-router";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";

import { usePlants } from "@/context/PlantsContext";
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
  const plantId = Number(id);
  const { plants, loaded, updatePlant, removePlant } = usePlants();
  const plant = plants.find((item) => item.id === plantId);

  if (!loaded) {
    return (
      <View style={styles.container}>
        <Text>Loading plant...</Text>
      </View>
    );
  }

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

    updatePlant(plant.id, { lastWatered: now });
  }

  function confirmDeletePlant() {
    if (!plant) return;

    const plantIdToDelete = plant.id;
    const plantName = plant.name;
    Alert.alert(
      "Delete plant?",
      `Are you sure you want to delete ${plantName}? This can't be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            removePlant(plantIdToDelete);
            router.replace("/");
          },
        },
      ],
    );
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

        <Pressable
          style={styles.deleteButton}
          onPress={confirmDeletePlant}
          accessibilityRole="button"
          accessibilityLabel={`Delete ${plant.name}`}
        >
          <Text style={styles.deleteButtonText}>Delete plant</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
