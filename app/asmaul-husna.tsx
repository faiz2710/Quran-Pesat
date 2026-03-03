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
  Dimensions,
} from "react-native";

// ==============================================
// TYPES & INTERFACES
// ==============================================

interface AsmaulHusnaItem {
  urutan: number;
  latin: string;
  arab: string;
  arti: string;
}

interface ApiResponse {
  statusCode: number;
  total: number;
  data: AsmaulHusnaItem[];
}

// ==============================================
// CONSTANTS
// ==============================================

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2; // 2 card per row dengan padding total 48

// ==============================================
// MAIN COMPONENT
// ==============================================

export default function AsmaulHusnaScreen() {
  const router = useRouter();
  const [asmaulList, setAsmaulList] = useState<AsmaulHusnaItem[]>([]);
  const [filteredList, setFilteredList] = useState<AsmaulHusnaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchAsmaulHusna = async () => {
    try {
      setError(null);
      setLoading(true);
      const response = await fetch("https://asmaul-husna-api.vercel.app/api/all");
      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
      const result: ApiResponse = await response.json();
      
      if (result.statusCode === 200 && result.data) {
        setAsmaulList(result.data);
        setFilteredList(result.data);
      } else {
        throw new Error("Data tidak valid");
      }
    } catch (err) {
      setError("Gagal memuat Asmaul Husna. Periksa koneksi internet Anda.");
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAsmaulHusna();
  }, []);

  // Filter berdasarkan pencarian
  useEffect(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) {
      setFilteredList(asmaulList);
    } else {
      const filtered = asmaulList.filter(
        (item) =>
          item.latin.toLowerCase().includes(query) ||
          item.arti.toLowerCase().includes(query)
      );
      setFilteredList(filtered);
    }
  }, [searchQuery, asmaulList]);

  const renderAsmaulItem = ({ item }: { item: AsmaulHusnaItem }) => (
    <View style={[styles.card, { width: CARD_WIDTH }]}>
      {/* Nomor Urut */}
      <View style={styles.numberBadge}>
        <Text style={styles.numberText}>{item.urutan}</Text>
      </View>

      {/* Konten */}
      <View style={styles.cardContent}>
        <Text style={styles.arabText}>{item.arab}</Text>
        <Text style={styles.latinText}>{item.latin}</Text>
        <Text style={styles.artiText} numberOfLines={2}>
          {item.arti}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0B1520" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#F0EAD6" />
        </Pressable>
        <Text style={styles.headerTitle}>Asmaul Husna</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={18} color="rgba(240,234,214,0.4)" />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari nama atau arti..."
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

      {/* Content */}
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#D4AF5F" />
          <Text style={styles.loadingText}>Memuat Asmaul Husna...</Text>
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <Ionicons name="cloud-offline-outline" size={48} color="rgba(212,175,95,0.5)" />
          <Text style={styles.errorText}>{error}</Text>
          <Pressable style={styles.retryButton} onPress={fetchAsmaulHusna}>
            <Text style={styles.retryButtonText}>Coba Lagi</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={filteredList}
          keyExtractor={(item) => item.urutan.toString()}
          renderItem={renderAsmaulItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          ListHeaderComponent={
            <View style={styles.infoHeader}>
              <Ionicons name="information-circle-outline" size={16} color="rgba(212,175,95,0.5)" />
              <Text style={styles.infoText}>
                {filteredList.length} dari 99 Nama Allah
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="search-outline" size={48} color="rgba(240,234,214,0.2)" />
              <Text style={styles.emptyText}>"{searchQuery}" tidak ditemukan</Text>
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
    backgroundColor: "#0D1B2A",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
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
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#F0EAD6",
    height: "100%",
  },

  // Info Header
  infoHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 16,
    marginLeft: 2,
    paddingHorizontal: 16,
  },
  infoText: {
    fontSize: 12,
    color: "rgba(240,234,214,0.3)",
    letterSpacing: 0.3,
  },

  // List
  listContainer: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 32,
  },
  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 12,
  },

  // Card
  card: {
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.1)",
    padding: 12,
    position: "relative",
  },
  numberBadge: {
    position: "absolute",
    top: -6,
    left: -6,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#D4AF5F",
    borderWidth: 2,
    borderColor: "#0B1520",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  numberText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#0B1520",
  },
  cardContent: {
    gap: 6,
    marginTop: 8,
  },
  arabText: {
    fontFamily: "serif",
    fontSize: 18,
    color: "#D4AF5F",
    textAlign: "center",
    marginBottom: 4,
  },
  latinText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#F0EAD6",
    textAlign: "center",
    letterSpacing: -0.2,
  },
  artiText: {
    fontSize: 11,
    color: "rgba(240,234,214,0.5)",
    textAlign: "center",
    lineHeight: 16,
  },

  // Loading & Error States
  loadingText: {
    color: "rgba(240,234,214,0.4)",
    fontSize: 14,
    marginTop: 8,
  },
  errorText: {
    color: "rgba(240,234,214,0.5)",
    fontSize: 14,
    textAlign: "center",
    paddingHorizontal: 30,
    lineHeight: 20,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "rgba(212,175,95,0.15)",
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.3)",
    marginTop: 8,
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