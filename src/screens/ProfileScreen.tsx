import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");
const GRID_SIZE = (width - 4) / 3;

const GRID_IMAGES = [
  "https://picsum.photos/seed/p1/300/300",
  "https://picsum.photos/seed/p2/300/300",
  "https://picsum.photos/seed/p3/300/300",
  "https://picsum.photos/seed/p4/300/300",
  "https://picsum.photos/seed/p5/300/300",
  "https://picsum.photos/seed/p6/300/300",
  "https://picsum.photos/seed/p7/300/300",
  "https://picsum.photos/seed/p8/300/300",
  "https://picsum.photos/seed/p9/300/300",
];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.username}>you</Text>
        <TouchableOpacity style={styles.settingsBtn}>
          <Ionicons name="settings-outline" size={22} color="#1C1C1E" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Info */}
        <View style={styles.profileSection}>
          <View style={styles.avatarWrap}>
            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=33" }}
              style={styles.avatar}
            />
            <View style={styles.editBadge}>
              <Ionicons name="add" size={14} color="#FFF" />
            </View>
          </View>

          <View style={styles.stats}>
            {[
              { label: "Posts", value: "48" },
              { label: "Followers", value: "1.2k" },
              { label: "Following", value: "384" },
            ].map((stat) => (
              <TouchableOpacity key={stat.label} style={styles.statItem}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.bioSection}>
          <Text style={styles.name}>Your Name</Text>
          <Text style={styles.bio}>📸 Photography & travel enthusiast{"\n"}✨ Capturing moments with AI</Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.editBtn} activeOpacity={0.8}>
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.shareBtn} activeOpacity={0.8}>
            <Ionicons name="share-outline" size={18} color="#1C1C1E" />
          </TouchableOpacity>
        </View>

        {/* Grid */}
        <View style={styles.grid}>
          {GRID_IMAGES.map((uri, i) => (
            <TouchableOpacity key={i} activeOpacity={0.9}>
              <Image source={{ uri }} style={{ width: GRID_SIZE, height: GRID_SIZE }} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F2EEE9",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 8,
  },
  username: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1C1C1E",
    letterSpacing: -0.5,
  },
  settingsBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 24,
  },
  avatarWrap: {
    position: "relative",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#E0E0E0",
    borderWidth: 3,
    borderColor: "#AFCBFF",
  },
  editBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#AFCBFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#F2EEE9",
  },
  stats: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
    gap: 2,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1C1C1E",
  },
  statLabel: {
    fontSize: 12,
    color: "#8E8E93",
    fontWeight: "500",
  },
  bioSection: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    gap: 4,
  },
  name: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1C1C1E",
  },
  bio: {
    fontSize: 13.5,
    color: "#1C1C1E",
    lineHeight: 19,
  },
  actions: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 8,
  },
  editBtn: {
    flex: 1,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  editBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1C1C1E",
  },
  shareBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 2,
  },
});
