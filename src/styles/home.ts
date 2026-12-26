import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  // Main screen container
  container: {
    flex: 1, // Takes up the entire available screen
    backgroundColor: "#F5F7F1", // Light green background
    padding: 20, // Space around the screen content
    paddingTop: 60, // Extra space at the top
  },

  // Header containing the app name and subtitle
  header: {
    marginBottom: 35, // Space between header and plant section
  },

  // App title
  logo: {
    fontSize: 28, // Large title text
    fontWeight: "bold",
    color: "#315C3B", // Dark green
  },

  // Small description underneath the app title
  subtitle: {
    fontSize: 14,
    color: "#777", // Grey text
    marginTop: 6, // Space above subtitle
  },

  // Title of the plant list section
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15, // Space between title and first plant
  },

  // Container holding all plant cards
  plantList: {
    flex: 1, // Uses remaining vertical space
  },

  // Individual plant card
  plantCard: {
    flexDirection: "row", // Places image and text next to each other
    alignItems: "center", // Vertically centers image and text
    backgroundColor: "#FFFFFF", // White card background
    borderRadius: 15, // Rounded card corners
    padding: 15, // Space inside the card
    marginBottom: 15, // Space between plant cards
    elevation: 2, // Small shadow on Android
  },

  // Circular placeholder for the plant image
  photoPlaceholder: {
    width: 85, // Image width
    height: 85, // Image height (same as width for a circle)
    borderRadius: 50, // Makes the square circular
    backgroundColor: "#E2EBDD", // Light green placeholder background
    justifyContent: "center", // Centers emoji horizontally
    alignItems: "center", // Centers emoji vertically
    marginRight: 15, // Space between image and plant information
  },

  // Emoji inside the image placeholder
  photoText: {
    fontSize: 38,
  },

  // Container holding the plant's name, location and status
  plantInfo: {
    flex: 1, // Takes up remaining horizontal space in the card
    gap: 6, // Space between each text element
  },

  // Plant name
  plantName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#315C3B",
  },

  // Plant location
  plantPlace: {
    fontSize: 14,
    color: "#777",
  },

  // Warning displayed when a plant needs watering
  needsWater: {
    fontSize: 14,
    color: "#C47735", // Orange to attract attention
    fontWeight: "bold",
  },

  // Warning displayed when a plant doesn't needs watering
  doesNotNeedWater: {
    fontSize: 14,
    color: "#087b14", // Green to indicate it's doing well
    fontWeight: "bold",
  },

  // Text that will eventually open the plant details screen
  viewDetails: {
    color: "#39734D",
    marginTop: 5,
    fontWeight: "bold",
  },

  // Message displayed when the user has no plants
  emptyMessage: {
    textAlign: "center", // Centers the message
    color: "#888",
    marginVertical: 15, // Space above and below the message
  },

  // Container for the Add Plant button
  addButton: {
    marginVertical: 15, // Space around the button
    borderRadius: 10,
    overflow: "hidden", // Keeps button content within rounded corners
  },
  addButtonText: {
    padding: 14,
    backgroundColor: "#39734D",
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});

export default styles;
