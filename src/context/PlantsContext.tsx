import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { Alert } from "react-native";

import { STARTER_PLANTS } from "@/data/plants";
import { Plant } from "@/types/types";

const STORAGE_KEY = "plantDiary/plants";

type NewPlant = Omit<Plant, "id">;

type PlantsContextValue = {
  plants: Plant[];
  loaded: boolean;
  addPlant: (data: NewPlant) => void;
  updatePlant: (id: number, changes: Partial<Plant>) => void;
  removePlant: (id: number) => void;
};

const PlantsContext = createContext<PlantsContextValue | null>(null);

function isStoredPlant(value: unknown): value is Omit<Plant, "lastWatered"> & {
  lastWatered: string;
} {
  if (typeof value !== "object" || value === null) return false;

  const plant = value as Record<string, unknown>;
  return (
    typeof plant.id === "number" &&
    typeof plant.name === "string" &&
    typeof plant.location === "string" &&
    typeof plant.wateringFrequency === "number" &&
    typeof plant.lastWatered === "string" &&
    !Number.isNaN(Date.parse(plant.lastWatered))
  );
}

export function PlantsProvider({ children }: { children: ReactNode }) {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function loadPlants() {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json === null) {
          setPlants(STARTER_PLANTS);
        } else {
          const stored: unknown = JSON.parse(json);
          if (!Array.isArray(stored) || !stored.every(isStoredPlant)) {
            throw new Error("Saved plant data has an invalid format.");
          }
          setPlants(
            stored.map((plant) => ({
              ...plant,
              lastWatered: new Date(plant.lastWatered),
            })),
          );
        }
      } catch (error) {
        console.error("Failed to load plants from storage:", error);
        Alert.alert(
          "Couldn't load plants",
          "Your saved plants couldn't be loaded. Starter plants will be shown instead.",
        );
        setPlants(STARTER_PLANTS);
      } finally {
        setLoaded(true);
      }
    }

    void loadPlants();
  }, []);

  useEffect(() => {
    if (!loaded) return;

    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(plants)).catch((error: unknown) => {
      console.error("Failed to save plants to storage:", error);
      Alert.alert(
        "Couldn't save plants",
        "Your latest plant changes may not be available after restarting the app.",
      );
    });
  }, [plants, loaded]);

  function addPlant(data: NewPlant) {
    setPlants((current) => {
      const id = current.reduce((highest, plant) => Math.max(highest, plant.id), 0) + 1;
      return [{ ...data, id }, ...current];
    });
  }

  function updatePlant(id: number, changes: Partial<Plant>) {
    setPlants((current) =>
      current.map((plant) =>
        plant.id === id ? { ...plant, ...changes, id: plant.id } : plant,
      ),
    );
  }

  function removePlant(id: number) {
    setPlants((current) => current.filter((plant) => plant.id !== id));
  }

  return (
    <PlantsContext.Provider
      value={{ plants, loaded, addPlant, updatePlant, removePlant }}
    >
      {children}
    </PlantsContext.Provider>
  );
}

export function usePlants() {
  const context = useContext(PlantsContext);
  if (!context) {
    throw new Error("usePlants() must be used inside <PlantsProvider>");
  }
  return context;
}
