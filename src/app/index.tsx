import { Button, ScrollView, Text, View } from "react-native";

import { plantList } from "@/data/plants";

import PlantCard from "../components/plantCard";
import styles from "../styles/home";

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
