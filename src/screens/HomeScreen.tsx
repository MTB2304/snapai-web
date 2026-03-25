import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import StoryReel from "../components/StoryReel";
import FeedCard from "../components/FeedCard";
import { feedPosts } from "../data/mockData";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="dark-content" backgroundColor="#F2EEE9" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>SnapAI</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
            <Ionicons name="search-outline" size={22} color="#1C1C1E" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
            <View style={styles.notifWrap}>
              <Ionicons name="notifications-outline" size={22} color="#1C1C1E" />
              <View style={styles.notifDot} />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Stories */}
        <View style={styles.storiesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Moments</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          <StoryReel />
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Feed */}
        <View style={styles.feedSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Following</Text>
          </View>
        </View>

        {feedPosts.map((post) => (
          <FeedCard key={post.id} post={post} />
        ))}

        {/* Bottom padding for floating nav */}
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
    paddingBottom: 4,
  },
  logo: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1C1C1E",
    letterSpacing: -0.5,
  },
  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  iconBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  notifWrap: {
    position: "relative",
  },
  notifDot: {
    position: "absolute",
    top: -1,
    right: -1,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#AFCBFF",
    borderWidth: 1.5,
    borderColor: "#F2EEE9",
  },
  scrollContent: {
    paddingTop: 8,
  },
  storiesSection: {
    backgroundColor: "#F2EEE9",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 6,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1C1C1E",
  },
  seeAll: {
    fontSize: 13,
    color: "#8E8E93",
    fontWeight: "500",
  },
  divider: {
    height: 1,
    backgroundColor: "#EDE9E3",
    marginHorizontal: 20,
    marginVertical: 8,
  },
  feedSection: {
    marginBottom: 4,
  },
});
