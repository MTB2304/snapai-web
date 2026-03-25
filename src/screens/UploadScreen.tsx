import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function UploadScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>New Post</Text>
      </View>
      <View style={styles.center}>
        <TouchableOpacity style={styles.uploadBox} activeOpacity={0.7}>
          <Ionicons name="camera" size={48} color="#AFCBFF" />
          <Text style={styles.uploadTitle}>Share a Moment</Text>
          <Text style={styles.uploadSubtitle}>Tap to choose from your library{"\n"}or take a new photo</Text>
        </TouchableOpacity>

        <View style={styles.aiChip}>
          <Ionicons name="sparkles" size={14} color="#1C1C1E" />
          <Text style={styles.aiText}>AI enhancement ready</Text>
        </View>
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
    gap: 20,
  },
  uploadBox: {
    width: 240,
    height: 240,
    borderRadius: 32,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
    borderWidth: 2,
    borderColor: "#EDE9E3",
    borderStyle: "dashed",
  },
  uploadTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1C1C1E",
  },
  uploadSubtitle: {
    fontSize: 13,
    color: "#8E8E93",
    textAlign: "center",
    lineHeight: 18,
  },
  aiChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#AFCBFF",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  aiText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1C1C1E",
  },
});
