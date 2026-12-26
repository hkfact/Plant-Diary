export type Plant = {
  id: number;
  name: string;
  location: string;
  wateringFrequency: number;
  lastWatered: Date;
  photoUri?: string; // Optional property for the photo URI
};
