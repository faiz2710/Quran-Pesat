import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Linking,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

// ==============================================
// TYPES & INTERFACES
// ==============================================

interface ArtikelItem {
  title: string;
  pubDate: string;
  link: string;
  guid: string;
  author: string;
  thumbnail: string;
  description: string;
  content: string;
  enclosure: {
    link: string;
    type: string;
  };
  categories: string[];
}

interface RssResponse {
  status: string;
  feed: {
    url: string;
    title: string;
    link: string;
    author: string;
    description: string;
    image: string;
  };
  items: ArtikelItem[];
}

// ==============================================
// CONSTANTS
// ==============================================

const COLORS = {
  gold: "#D4AF5F",
  goldFade: "rgba(212,175,95,0.12)",
  cream: "#F0EAD6",
  dark: "#0B1520",
  darkLight: "#0D1B2A",
  white: "#FFFFFF",
  textLight: "rgba(240,234,214,0.4)",
  textLighter: "rgba(240,234,214,0.3)",
};

// ==============================================
// HELPER FUNCTIONS
// ==============================================

const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return dateString;
  }
};

const stripHtml = (html: string): string => {
  return html.replace(/<[^>]*>/g, "").trim();
};

const extractImageFromContent = (content: string): string | null => {
  const imgRegex = /<img[^>]+src="([^">]+)"/;
  const match = content.match(imgRegex);
  return match ? match[1] : null;
};

const getImageUrl = (item: ArtikelItem): string | null => {
  // Priority 1: thumbnail from API
  if (item.thumbnail && item.thumbnail.startsWith("http")) {
    return item.thumbnail;
  }
  
  // Priority 2: enclosure link
  if (item.enclosure?.link && item.enclosure.link.startsWith("http")) {
    return item.enclosure.link;
  }
  
  // Priority 3: extract from content
  if (item.content) {
    const imgUrl = extractImageFromContent(item.content);
    if (imgUrl) return imgUrl;
  }
  
  // Priority 4: extract from description
  if (item.description) {
    const imgUrl = extractImageFromContent(item.description);
    if (imgUrl) return imgUrl;
  }
  
  return null;
};

const getCategory = (item: ArtikelItem): string => {
  if (item.categories && item.categories.length > 0) {
    return item.categories[0];
  }
  return "Khazanah";
};

// ==============================================
// MAIN COMPONENT
// ==============================================

export default function ArtikelScreen() {
  const [articles, setArticles] = useState<ArtikelItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchArtikel = async () => {
    try {
      setError(null);
      setLoading(true);
      
      const response = await fetch(
        "https://api.rss2json.com/v1/api.json?rss_url=https://republika.co.id/rss/khazanah"
      );
      
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
      
      const data: RssResponse = await response.json();
      
      if (data.status !== "ok") {
        throw new Error("Failed to load RSS feed");
      }
      
      // Filter items that have valid data
      const validItems = data.items.filter(item => 
        item.title && item.link && item.pubDate
      );
      
      setArticles(validItems);
    } catch (err) {
      setError("Gagal memuat artikel. Periksa koneksi internet Anda.");
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArtikel();
  }, []);

  const renderItem = ({ item, index }: { item: ArtikelItem; index: number }) => {
    const imageUrl = getImageUrl(item);
    const isFeatured = index === 0;
    const category = getCategory(item);
    const hasImage = imageUrl !== null;

    return (
      <Pressable
        style={({ pressed }) => [
          styles.card,
          isFeatured && styles.cardFeatured,
          pressed && styles.cardPressed,
        ]}
        onPress={() => Linking.openURL(item.link)}
      >
        {/* Image Section */}
        {hasImage ? (
          <Image
            source={{ uri: imageUrl }}
            style={isFeatured ? styles.imageLarge : styles.imageSmall}
            resizeMode="cover"
          />
        ) : (
          <View style={[isFeatured ? styles.imageLarge : styles.imageSmall, styles.imagePlaceholder]}>
            <Ionicons 
              name="image-outline" 
              size={isFeatured ? 48 : 32} 
              color={COLORS.textLighter} 
            />
          </View>
        )}

        {/* Content Section */}
        <View style={styles.cardContent}>
          {/* Header with Category and Date */}
          <View style={styles.cardHeader}>
            <View style={styles.categoryContainer}>
              <Ionicons name="pricetag-outline" size={10} color={COLORS.gold} />
              <Text style={styles.categoryText}>{category}</Text>
            </View>
            <View style={styles.dateContainer}>
              <Ionicons name="time-outline" size={10} color={COLORS.textLighter} />
              <Text style={styles.dateText}>{formatDate(item.pubDate)}</Text>
            </View>
          </View>

          {/* Title */}
          <Text 
            style={[styles.title, isFeatured && styles.titleLarge]} 
            numberOfLines={isFeatured ? 3 : 2}
          >
            {item.title}
          </Text>

          {/* Description (only for featured) */}
          {isFeatured && item.description && (
            <Text style={styles.description} numberOfLines={2}>
              {stripHtml(item.description)}
            </Text>
          )}

          {/* Footer with Author and Read More */}
          <View style={styles.cardFooter}>
            <View style={styles.authorContainer}>
              <Ionicons name="person-outline" size={11} color={COLORS.textLighter} />
              <Text style={styles.authorText} numberOfLines={1}>
                {item.author || "Republika Online"}
              </Text>
            </View>
            
            <View style={styles.readMoreButton}>
              <Text style={styles.readMoreText}>Baca</Text>
              <Ionicons name="arrow-forward" size={11} color={COLORS.gold} />
            </View>
          </View>
        </View>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.darkLight} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Artikel Islami</Text>
        <Text style={styles.headerSubtitle}>Berita dan wawasan terkini</Text>
      </View>

      {/* Loading State */}
      {loading && (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={COLORS.gold} />
          <Text style={styles.loadingText}>Memuat artikel...</Text>
        </View>
      )}

      {/* Error State */}
      {error && !loading && (
        <View style={styles.centerContainer}>
          <Ionicons name="cloud-offline-outline" size={48} color={COLORS.textLighter} />
          <Text style={styles.errorText}>{error}</Text>
          <Pressable style={styles.retryButton} onPress={fetchArtikel}>
            <Ionicons name="refresh-outline" size={16} color={COLORS.gold} />
            <Text style={styles.retryText}>Coba Lagi</Text>
          </Pressable>
        </View>
      )}

      {/* Success State with Articles List */}
      {!loading && !error && (
        <FlatList
          data={articles}
          keyExtractor={(item, index) => item.guid || `${item.link}-${index}`}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Ionicons name="newspaper-outline" size={14} color={COLORS.textLighter} />
              <Text style={styles.listCount}>{articles.length} artikel tersedia</Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="document-text-outline" size={48} color={COLORS.textLighter} />
              <Text style={styles.emptyText}>Tidak ada artikel</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

// ==============================================
// STYLES
// ==============================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.dark,
  },
  centerContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    paddingBottom: 60,
  },

  // Header Styles
  header: {
    backgroundColor: COLORS.darkLight,
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.cream,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: COLORS.textLight,
  },

  // List Styles
  listContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  listHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 16,
  },
  listCount: {
    fontSize: 12,
    color: COLORS.textLighter,
    letterSpacing: 0.3,
  },
  separator: {
    height: 16,
  },

  // Card Styles
  card: {
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.1)",
    overflow: "hidden",
  },
  cardFeatured: {
    borderColor: "rgba(212,175,95,0.2)",
    backgroundColor: "rgba(212,175,95,0.05)",
  },
  cardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },

  // Image Styles
  imageLarge: {
    width: "100%",
    height: 200,
    backgroundColor: "rgba(255,255,255,0.03)",
  },
  imageSmall: {
    width: "100%",
    height: 140,
    backgroundColor: "rgba(255,255,255,0.03)",
  },
  imagePlaceholder: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(212,175,95,0.05)",
  },

  // Content Styles
  cardContent: {
    padding: 16,
    gap: 12,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  categoryContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: "rgba(212,175,95,0.12)",
  },
  categoryText: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.gold,
    letterSpacing: 0.3,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  dateText: {
    fontSize: 11,
    color: COLORS.textLighter,
  },

  // Title Styles
  title: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.cream,
    lineHeight: 22,
  },
  titleLarge: {
    fontSize: 18,
    lineHeight: 26,
  },

  // Description Styles
  description: {
    fontSize: 13,
    color: "rgba(240,234,214,0.5)",
    lineHeight: 20,
  },

  // Footer Styles
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  authorContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    flex: 1,
  },
  authorText: {
    fontSize: 11,
    color: COLORS.textLighter,
    fontStyle: "italic",
    flex: 1,
  },
  readMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "rgba(212,175,95,0.12)",
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.2)",
  },
  readMoreText: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.gold,
  },

  // Loading & Error States
  loadingText: {
    color: COLORS.textLight,
    fontSize: 14,
    marginTop: 8,
  },
  errorText: {
    color: COLORS.textLight,
    fontSize: 14,
    textAlign: "center",
    paddingHorizontal: 32,
    lineHeight: 20,
  },
  retryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "rgba(212,175,95,0.12)",
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.3)",
    marginTop: 8,
  },
  retryText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.gold,
  },

  // Empty State
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    gap: 12,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.textLighter,
  },
});