import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#F7FAF5",
  },
  title: {
    marginBottom: 24,
    color: "#244B32",
    fontSize: 28,
    fontWeight: "700",
  },
  input: {
    marginBottom: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#CBD8CC",
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    fontSize: 16,
  },
  error: {
    marginBottom: 12,
    color: "#B42318",
  },
  button: {
    alignItems: "center",
    marginTop: 8,
    padding: 14,
    borderRadius: 10,
    backgroundColor: "#39734D",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  cancelButton: {
    alignItems: "center",
    marginTop: 12,
    padding: 12,
  },
  cancelText: {
    color: "#39734D",
    fontSize: 16,
  },
});

export default styles;
