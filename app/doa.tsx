import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

// ==============================================
// TYPES & INTERFACES
// ==============================================

interface DoaItem {
  id: number;
  judul: string;
  latin: string;
  arab: string;
  terjemah: string;
}

// ==============================================
// MAIN COMPONENT
// ==============================================

export default function DoaHarianScreen() {
  const router = useRouter();
  const [doaList, setDoaList] = useState<DoaItem[]>([]);
  const [filteredDoa, setFilteredDoa] = useState<DoaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"semua" | "favorit">("semua");

  // Fetch doa data
  const fetchDoaData = async () => {
    try {
      setError(null);
      setLoading(true);
      const response = await fetch("https://open-api.my.id/api/doa");
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data: DoaItem[] = await response.json();
      setDoaList(data);
      setFilteredDoa(data);
    } catch {
      setError("Gagal memuat doa. Periksa koneksi internet.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoaData();
  }, []);

  // Filter doa based on search query
  useEffect(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) {
      setFilteredDoa(doaList);
    } else {
      const filtered = doaList.filter(
        (doa) =>
          doa.judul.toLowerCase().includes(query) ||
          doa.terjemah.toLowerCase().includes(query) ||
          doa.latin.toLowerCase().includes(query)
      );
      setFilteredDoa(filtered);
    }
  }, [searchQuery, doaList]);

  // Render each doa item
  const renderDoaItem = ({ item, index }: { item: DoaItem; index: number }) => (
    <Pressable
      style={({ pressed }) => [styles.doaCard, pressed && styles.doaCardPressed]}
      onPress={() => router.push({
        pathname: '/detail-doa' as any,
        params: { id: item.id }
      })}
    >
      <View style={styles.doaHeader}>
        <View style={styles.titleContainer}>
          <Text style={styles.doaTitle}>{item.judul}</Text>
          <View style={styles.authorBadge}>
            <Text style={styles.authorText}>Sesuatu</Text>
          </View>
        </View>
        <View style={styles.numberBadge}>
          <Text style={styles.numberText}>#{item.id}</Text>
        </View>
      </View>

      <Text style={styles.doaLatin} numberOfLines={2}>
        {item.latin}
      </Text>

      <Text style={styles.doaTerjemah} numberOfLines={2}>
        {item.terjemah}
      </Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0B1520" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#F0EAD6" />
          </Pressable>
          <Text style={styles.headerTitle}>Doa Harian</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={18} color="rgba(240,234,214,0.4)" />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari judul, arti, latin..."
            placeholderTextColor="rgba(240,234,214,0.3)"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={16} color="rgba(240,234,214,0.35)" />
            </Pressable>
          )}
        </View>

        {/* Tab Filter */}
        <View style={styles.tabContainer}>
          <Pressable
            style={[styles.tabButton, activeTab === "semua" && styles.tabButtonActive]}
            onPress={() => setActiveTab("semua")}
          >
            <Text style={[styles.tabText, activeTab === "semua" && styles.tabTextActive]}>
              Semua
            </Text>
          </Pressable>
          <Pressable
            style={[styles.tabButton, activeTab === "favorit" && styles.tabButtonActive]}
            onPress={() => setActiveTab("favorit")}
          >
            <Text style={[styles.tabText, activeTab === "favorit" && styles.tabTextActive]}>
              Favorit (0)
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Content */}
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#D4AF5F" />
          <Text style={styles.loadingText}>Memuat doa...</Text>
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <Ionicons name="cloud-offline-outline" size={48} color="rgba(212,175,95,0.5)" />
          <Text style={styles.errorText}>{error}</Text>
          <Pressable style={styles.retryButton} onPress={fetchDoaData}>
            <Text style={styles.retryButtonText}>Coba Lagi</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={filteredDoa}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderDoaItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="document-text-outline" size={48} color="rgba(240,234,214,0.2)" />
              <Text style={styles.emptyText}>Tidak ada doa ditemukan</Text>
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
    backgroundColor: "#0B1520",
  },
  centerContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    paddingBottom: 60,
  },

  // Header
  header: {
    backgroundColor: "#0D1B2A",
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#F0EAD6",
  },

  // Search Bar
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.15)",
    paddingHorizontal: 14,
    height: 46,
    gap: 10,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#F0EAD6",
    height: "100%",
  },

  // Tab Filter
  tabContainer: {
    flexDirection: "row",
    gap: 12,
  },
  tabButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  tabButtonActive: {
    backgroundColor: "rgba(212,175,95,0.15)",
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.3)",
  },
  tabText: {
    fontSize: 13,
    color: "rgba(240,234,214,0.5)",
    fontWeight: "500",
  },
  tabTextActive: {
    color: "#D4AF5F",
  },

  // List
  listContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  separator: {
    height: 12,
  },

  // Doa Card
  doaCard: {
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.1)",
    gap: 8,
  },
  doaCardPressed: {
    backgroundColor: "rgba(212,175,95,0.08)",
    transform: [{ scale: 0.99 }],
  },
  doaHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 4,
  },
  titleContainer: {
    flex: 1,
    gap: 4,
  },
  doaTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#F0EAD6",
    marginBottom: 2,
  },
  authorBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: "rgba(212,175,95,0.1)",
    borderRadius: 4,
    alignSelf: "flex-start",
  },
  authorText: {
    fontSize: 10,
    color: "rgba(212,175,95,0.7)",
    fontWeight: "500",
  },
  numberBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: "rgba(212,175,95,0.08)",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.2)",
  },
  numberText: {
    fontSize: 11,
    color: "#D4AF5F",
    fontWeight: "600",
  },
  doaLatin: {
    fontSize: 13,
    color: "rgba(240,234,214,0.5)",
    fontStyle: "italic",
    lineHeight: 19,
  },
  doaTerjemah: {
    fontSize: 13,
    color: "rgba(240,234,214,0.65)",
    lineHeight: 19,
  },

  // Loading & Error States
  loadingText: {
    color: "rgba(240,234,214,0.4)",
    fontSize: 14,
  },
  errorText: {
    color: "rgba(240,234,214,0.5)",
    fontSize: 14,
    textAlign: "center",
    paddingHorizontal: 30,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "rgba(212,175,95,0.15)",
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.3)",
  },
  retryButtonText: {
    color: "#D4AF5F",
    fontWeight: "600",
    fontSize: 14,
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
    color: "rgba(240,234,214,0.3)",
  },
});