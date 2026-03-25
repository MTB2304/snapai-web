import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function ForYouScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>For You</Text>
      </View>
      <View style={styles.center}>
        <Ionicons name="sparkles" size={48} color="#AFCBFF" />
        <Text style={styles.comingSoon}>Personalized feed coming soon</Text>
        <Text style={styles.subtitle}>AI-curated photos just for you</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F2EEE9",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1C1C1E",
    letterSpacing: -0.5,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 100,
    gap: 12,
  },
  comingSoon: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1C1C1E",
    marginTop: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#8E8E93",
  },
});
