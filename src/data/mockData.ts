export const stories = [
  { id: "0", username: "Your Story", isOwn: true, avatar: null },
  { id: "1", username: "emma.j", avatar: "https://i.pravatar.cc/150?img=1", hasStory: true },
  { id: "2", username: "alex_m", avatar: "https://i.pravatar.cc/150?img=3", hasStory: true },
  { id: "3", username: "sofia.k", avatar: "https://i.pravatar.cc/150?img=5", hasStory: true },
  { id: "4", username: "james.r", avatar: "https://i.pravatar.cc/150?img=7", hasStory: true },
  { id: "5", username: "luna.w", avatar: "https://i.pravatar.cc/150?img=9", hasStory: true },
  { id: "6", username: "mike.t", avatar: "https://i.pravatar.cc/150?img=11", hasStory: false },
  { id: "7", username: "ava.p", avatar: "https://i.pravatar.cc/150?img=13", hasStory: true },
];

export interface Post {
  id: string;
  username: string;
  avatar: string;
  location: string;
  image: string;
  caption: string;
  likes: number;
  liked: boolean;
  saved: boolean;
  timeAgo: string;
}

export const feedPosts: Post[] = [
  {
    id: "1",
    username: "emma.j",
    avatar: "https://i.pravatar.cc/150?img=1",
    location: "Tokyo, Japan",
    image: "https://picsum.photos/seed/snap1/800/1000",
    caption: "Golden hour magic ✨ Nothing beats this view after a long day exploring the city streets.",
    likes: 1243,
    liked: false,
    saved: false,
    timeAgo: "2h",
  },
  {
    id: "2",
    username: "alex_m",
    avatar: "https://i.pravatar.cc/150?img=3",
    location: "Paris, France",
    image: "https://picsum.photos/seed/snap2/800/1000",
    caption: "La vie en rose 🌸 Every corner of this city feels like a painting.",
    likes: 892,
    liked: true,
    saved: true,
    timeAgo: "4h",
  },
  {
    id: "3",
    username: "sofia.k",
    avatar: "https://i.pravatar.cc/150?img=5",
    location: "Santorini, Greece",
    image: "https://picsum.photos/seed/snap3/800/1000",
    caption: "Blue domes and endless ocean 🌊 This place is genuinely unreal.",
    likes: 3421,
    liked: false,
    saved: false,
    timeAgo: "6h",
  },
  {
    id: "4",
    username: "james.r",
    avatar: "https://i.pravatar.cc/150?img=7",
    location: "New York, USA",
    image: "https://picsum.photos/seed/snap4/800/1000",
    caption: "City that never sleeps 🌃 Caught this right after the rain cleared.",
    likes: 567,
    liked: false,
    saved: true,
    timeAgo: "8h",
  },
  {
    id: "5",
    username: "luna.w",
    avatar: "https://i.pravatar.cc/150?img=9",
    location: "Kyoto, Japan",
    image: "https://picsum.photos/seed/snap5/800/1000",
    caption: "Cherry blossom season 🌸 Worth every early morning wake up.",
    likes: 2189,
    liked: true,
    saved: false,
    timeAgo: "12h",
  },
];
