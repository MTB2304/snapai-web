import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Post } from "../data/mockData";

const { width } = Dimensions.get("window");

interface Props {
  post: Post;
}

export default function FeedCard({ post }: Props) {
  const [liked, setLiked] = useState(post.liked);
  const [saved, setSaved] = useState(post.saved);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={{ uri: post.avatar }} style={styles.avatar} />
        <View style={styles.headerText}>
          <Text style={styles.username}>{post.username}</Text>
          {post.location ? (
            <View style={styles.locationRow}>
              <Ionicons name="location-outline" size={11} color="#8E8E93" />
              <Text style={styles.location}>{post.location}</Text>
            </View>
          ) : null}
        </View>
        <View style={styles.headerRight}>
          <Text style={styles.timeAgo}>{post.timeAgo}</Text>
          <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons name="ellipsis-horizontal" size={18} color="#8E8E93" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Photo */}
      <Image
        source={{ uri: post.image }}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Actions */}
      <View style={styles.actions}>
        <View style={styles.actionsLeft}>
          <TouchableOpacity style={styles.actionBtn} onPress={handleLike} activeOpacity={0.7}>
            <Ionicons
              name={liked ? "heart" : "heart-outline"}
              size={24}
              color={liked ? "#FF6B9D" : "#1C1C1E"}
            />
            <Text style={[styles.actionCount, liked && styles.actionCountLiked]}>
              {likeCount.toLocaleString()}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn} activeOpacity={0.7}>
            <Ionicons name="chatbubble-outline" size={22} color="#1C1C1E" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn} activeOpacity={0.7}>
            <Ionicons name="paper-plane-outline" size={22} color="#1C1C1E" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => setSaved((p) => !p)} activeOpacity={0.7}>
          <Ionicons
            name={saved ? "bookmark" : "bookmark-outline"}
            size={22}
            color={saved ? "#AFCBFF" : "#1C1C1E"}
          />
        </TouchableOpacity>
      </View>

      {/* Caption */}
      <View style={styles.captionWrap}>
        <Text style={styles.captionText}>
          <Text style={styles.captionUsername}>{post.username} </Text>
          {post.caption}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginHorizontal: 16,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#E0E0E0",
  },
  headerText: {
    flex: 1,
  },
  username: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1C1C1E",
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    marginTop: 1,
  },
  location: {
    fontSize: 11,
    color: "#8E8E93",
  },
  headerRight: {
    alignItems: "flex-end",
    gap: 4,
  },
  timeAgo: {
    fontSize: 11,
    color: "#8E8E93",
  },
  image: {
    width: "100%",
    height: width - 32,
    backgroundColor: "#E0E0E0",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  actionsLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  actionCount: {
    fontSize: 13,
    fontWeight: "500",
    color: "#1C1C1E",
  },
  actionCountLiked: {
    color: "#FF6B9D",
  },
  captionWrap: {
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  captionText: {
    fontSize: 13.5,
    color: "#1C1C1E",
    lineHeight: 19,
  },
  captionUsername: {
    fontWeight: "600",
  },
});
