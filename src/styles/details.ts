import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7F1",
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 30,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },

  backButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    elevation: 2,
  },

  backButtonText: {
    color: "#39734D",
    fontSize: 16,
    fontWeight: "bold",
  },

  screenTitle: {
    flex: 1,
    textAlign: "center",
    marginRight: 75,
    color: "#315C3B",
    fontSize: 20,
    fontWeight: "bold",
  },

  photoCard: {
    height: 220,
    borderRadius: 15,
    backgroundColor: "#E2EBDD",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },

  photoEmoji: {
    fontSize: 95,
  },

  detailsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    elevation: 2,
  },

  plantName: {
    color: "#315C3B",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 12,
  },

  statusBadge: {
    alignSelf: "flex-start",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },

  needsWaterBadge: {
    backgroundColor: "#F4DFC9",
  },

  healthyBadge: {
    backgroundColor: "#DCF0DF",
  },

  statusText: {
    fontSize: 14,
    fontWeight: "bold",
  },

  needsWaterText: {
    color: "#C47735",
  },

  healthyText: {
    color: "#087B14",
  },

  detailsSection: {
    marginTop: 22,
  },

  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: "#EDF0EA",
  },

  detailIcon: {
    width: 42,
    fontSize: 24,
  },

  detailContent: {
    flex: 1,
  },

  detailLabel: {
    color: "#777777",
    fontSize: 13,
    marginBottom: 3,
  },

  detailValue: {
    color: "#333333",
    fontSize: 16,
    fontWeight: "600",
  },

  emptyCard: {
    marginTop: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    paddingVertical: 45,
    alignItems: "center",
  },

  emptyEmoji: {
    fontSize: 48,
  },

  emptyTitle: {
    marginTop: 12,
    color: "#315C3B",
    fontSize: 20,
    fontWeight: "bold",
  },

  waterButton: {
    backgroundColor: "#39734D",
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
    paddingVertical: 14,
  },

  waterButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  deleteButton: {
    alignItems: "center",
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#B42318",
  },

  deleteButtonText: {
    color: "#B42318",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default styles;
