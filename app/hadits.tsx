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
  View,
} from "react-native";

// ==============================================
// TYPES & INTERFACES
// ==============================================

interface HaditsItem {
  no: string;
  judul: string;
  arab: string;
  indo: string;
}

interface ApiResponse {
  status: number;
  data: HaditsItem[];
}

// ==============================================
// MAIN COMPONENT
// ==============================================

export default function HaditsScreen() {
  const router = useRouter();
  const [haditsList, setHaditsList] = useState<HaditsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const fetchHaditsData = async () => {
    try {
      setError(null);
      setLoading(true);
      const response = await fetch("https://muslim-api-three.vercel.app/v1/hadits");
      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
      const result: ApiResponse = await response.json();
      
      if (result.status === 200 && result.data) {
        setHaditsList(result.data);
      } else {
        throw new Error("Data tidak valid");
      }
    } catch (err) {
      setError("Gagal memuat hadits. Periksa koneksi internet Anda.");
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHaditsData();
  }, []);

  const toggleExpand = (index: number) => {
    setExpandedItems(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const isExpanded = (index: number) => expandedItems.includes(index);

  const renderHaditsItem = ({ item, index }: { item: HaditsItem; index: number }) => {
    const expanded = isExpanded(index);

    return (
      <Pressable
        style={[styles.haditsCard, expanded && styles.haditsCardExpanded]}
        onPress={() => toggleExpand(index)}
      >
        {/* Header: Nomor Hadits */}
        <View style={styles.cardHeader}>
          <View style={styles.numberBadge}>
            <Ionicons name="bookmark-outline" size={12} color="#D4AF5F" />
            <Text style={styles.numberText}>Hadits ke-{item.no}</Text>
          </View>
          <Ionicons
            name={expanded ? "chevron-up" : "chevron-down"}
            size={20}
            color="rgba(212,175,95,0.5)"
          />
        </View>

        {/* Judul Hadits */}
        <Text style={styles.judulText}>{item.judul}</Text>

        {/* Teks Arab */}
        <View style={styles.arabContainer}>
          <Text style={styles.arabText} numberOfLines={expanded ? undefined : 3}>
            {item.arab}
          </Text>
        </View>

        {/* Terjemahan */}
        <View style={styles.terjemahContainer}>
          <Text style={styles.terjemahLabel}>Artinya:</Text>
          <Text style={styles.terjemahText} numberOfLines={expanded ? undefined : 3}>
            {item.indo}
          </Text>
        </View>

        {/* Hint untuk expand/collapse */}
        {!expanded && (
          <Text style={styles.expandHint}>Ketuk untuk melihat lengkap ›</Text>
        )}
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0B1520" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#F0EAD6" />
        </Pressable>
        <Text style={styles.headerTitle}>Kumpulan Hadits</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Content */}
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#D4AF5F" />
          <Text style={styles.loadingText}>Memuat hadits...</Text>
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <Ionicons name="cloud-offline-outline" size={48} color="rgba(212,175,95,0.5)" />
          <Text style={styles.errorText}>{error}</Text>
          <Pressable style={styles.retryButton} onPress={fetchHaditsData}>
            <Text style={styles.retryButtonText}>Coba Lagi</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={haditsList}
          keyExtractor={(item) => item.no}
          renderItem={renderHaditsItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListHeaderComponent={
            <View style={styles.infoHeader}>
              <Ionicons name="information-circle-outline" size={16} color="rgba(212,175,95,0.5)" />
              <Text style={styles.infoText}>
                {haditsList.length} hadits • Ketuk card untuk melihat lengkap
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="document-text-outline" size={48} color="rgba(240,234,214,0.2)" />
              <Text style={styles.emptyText}>Tidak ada hadits</Text>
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

  // Info Header
  infoHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 12,
    marginLeft: 2,
  },
  infoText: {
    fontSize: 12,
    color: "rgba(240,234,214,0.3)",
    letterSpacing: 0.3,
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

  // Hadits Card
  haditsCard: {
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.1)",
    gap: 12,
  },
  haditsCardExpanded: {
    borderColor: "rgba(212,175,95,0.3)",
    backgroundColor: "rgba(212,175,95,0.05)",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  numberBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: "rgba(212,175,95,0.1)",
    borderRadius: 6,
  },
  numberText: {
    fontSize: 11,
    color: "#D4AF5F",
    fontWeight: "600",
  },
  judulText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#F0EAD6",
    marginBottom: 4,
    letterSpacing: -0.2,
  },
  arabContainer: {
    backgroundColor: "rgba(255,255,255,0.02)",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.08)",
  },
  arabText: {
    fontFamily: "serif",
    fontSize: 16,
    color: "#F0EAD6",
    lineHeight: 28,
    textAlign: "right",
  },
  terjemahContainer: {
    gap: 4,
  },
  terjemahLabel: {
    fontSize: 12,
    color: "rgba(212,175,95,0.6)",
    fontWeight: "600",
  },
  terjemahText: {
    fontSize: 14,
    color: "rgba(240,234,214,0.7)",
    lineHeight: 22,
  },
  expandHint: {
    fontSize: 11,
    color: "rgba(212,175,95,0.4)",
    textAlign: "right",
    marginTop: 4,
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