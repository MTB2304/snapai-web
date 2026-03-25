import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { stories } from "../data/mockData";

export default function StoryReel() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {stories.map((story) => (
        <TouchableOpacity key={story.id} style={styles.item} activeOpacity={0.8}>
          {story.isOwn ? (
            <View style={styles.addStoryCircle}>
              <View style={styles.addStoryInner}>
                <Ionicons name="person" size={26} color="#AEAEAE" />
              </View>
              <View style={styles.addBadge}>
                <Ionicons name="add" size={12} color="#FFF" />
              </View>
            </View>
          ) : (
            <View style={[styles.avatarRing, story.hasStory && styles.avatarRingActive]}>
              <Image source={{ uri: story.avatar! }} style={styles.avatar} />
            </View>
          )}
          <Text style={styles.username} numberOfLines={1}>
            {story.isOwn ? "Your Story" : story.username}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 16,
  },
  item: {
    alignItems: "center",
    width: 68,
  },
  addStoryCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#EDE9E3",
    alignItems: "center",
    justifyContent: "center",
  },
  addStoryInner: {
    alignItems: "center",
    justifyContent: "center",
  },
  addBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#AFCBFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#F2EEE9",
  },
  avatarRing: {
    width: 66,
    height: 66,
    borderRadius: 33,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "transparent",
    backgroundColor: "transparent",
  },
  avatarRingActive: {
    borderColor: "#AFCBFF",
    padding: 2,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#E0E0E0",
  },
  username: {
    marginTop: 6,
    fontSize: 11,
    color: "#1C1C1E",
    textAlign: "center",
    fontWeight: "500",
  },
});
