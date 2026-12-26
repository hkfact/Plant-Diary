import { Plant } from "@/types/types";

export const STARTER_PLANTS: Plant[] = [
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
