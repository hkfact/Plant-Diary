import { Stack } from "expo-router";

import { PlantsProvider } from "@/context/PlantsContext";

export default function RootLayout() {
  return (
    <PlantsProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </PlantsProvider>
  );
}
