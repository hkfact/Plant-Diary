import { Plant } from "@/types/types";

export const plantList: Plant[] = [
  {
    id: 1,
    name: "Monstera",
    location: "Bedroom window",
    wateringFrequency: 5,
    lastWatered: new Date(2026, 11, 19),
  },
  {
    id: 2,
    name: "Snake Plant",
    location: "Living room",
    wateringFrequency: 7,
    lastWatered: new Date(2026, 11, 15),
  },
  {
    id: 3,
    name: "Rubber Tree",
    location: "Office",
    wateringFrequency: 10,
    lastWatered: new Date(2026, 11, 10),
  },
];

export function getPlantById(id: number | string | string[] | undefined) {
  const plantId = Array.isArray(id) ? Number(id[0]) : Number(id);
  return plantList.find((plant) => plant.id === plantId);
}

export function updatePlantLastWatered(id: number, lastWatered: Date): void {
  const plant = plantList.find((item) => item.id === id);

  if (plant) {
    plant.lastWatered = lastWatered;
  }
}
