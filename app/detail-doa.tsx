import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

// ==============================================
// TYPES & INTERFACES
// ==============================================

interface DoaDetail {
  id: number;
  judul: string;
  arab: string;
  latin: string;
  terjemah: string;
}

// ==============================================
// MAIN COMPONENT
// ==============================================

export default function DetailDoaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [doa, setDoa] = useState<DoaDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    fetchAllDoaAndFilter();
  }, [id]);

  const fetchAllDoaAndFilter = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Ambil semua doa dulu
      const response = await fetch("https://open-api.my.id/api/doa");
      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
      const data: DoaDetail[] = await response.json();
      
      // Filter berdasarkan ID
      const foundDoa = data.find((item) => item.id === parseInt(id));
      
      if (foundDoa) {
        setDoa(foundDoa);
      } else {
        setError("Doa tidak ditemukan");
      }
    } catch (err) {
      setError("Gagal memuat detail doa. Periksa koneksi internet Anda.");
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContainer]}>
        <StatusBar barStyle="light-content" backgroundColor="#0B1520" />
        <ActivityIndicator size="large" color="#D4AF5F" />
        <Text style={styles.loadingText}>Memuat doa...</Text>
      </View>
    );
  }

  if (error || !doa) {
    return (
      <View style={[styles.container, styles.centerContainer]}>
        <StatusBar barStyle="light-content" backgroundColor="#0B1520" />
        <Ionicons name="alert-circle-outline" size={48} color="rgba(212,175,95,0.5)" />
        <Text style={styles.errorText}>{error || "Doa tidak ditemukan"}</Text>
        <Pressable style={styles.retryButton} onPress={() => router.back()}>
          <Text style={styles.retryButtonText}>Kembali</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0B1520" />

      {/* Header dengan tombol kembali dan judul */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#F0EAD6" />
        </Pressable>
        <Text style={styles.headerTitle}>Detail Doa</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Judul Doa */}
        <View style={styles.titleContainer}>
          <Text style={styles.doaTitle}>{doa.judul}</Text>
          <View style={styles.idBadge}>
            <Text style={styles.idText}>#{doa.id}</Text>
          </View>
        </View>

        {/* Card untuk Teks Arab */}
        <View style={styles.arabCard}>
          <Text style={styles.arabText}>{doa.arab}</Text>
        </View>

        {/* Card untuk Latin */}
        <View style={styles.infoCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="language-outline" size={18} color="#D4AF5F" />
            <Text style={styles.cardTitle}>Latin / Transliterasi</Text>
          </View>
          <Text style={styles.latinText}>{doa.latin}</Text>
        </View>

        {/* Card untuk Terjemahan */}
        <View style={styles.infoCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="book-outline" size={18} color="#D4AF5F" />
            <Text style={styles.cardTitle}>Terjemahan Indonesia</Text>
          </View>
          <Text style={styles.terjemahText}>{doa.terjemah}</Text>
        </View>

        {/* Footer untuk navigasi cepat ke doa sebelumnya/selanjutnya */}
        <View style={styles.navigationFooter}>
          {doa.id > 1 && (
            <Pressable
              style={styles.navButton}
              onPress={() => {
                // Ganti parameter ID dan refresh data
                router.setParams({ id: String(doa.id - 1) });
                // Trigger re-fetch dengan efek useEffect yang bergantung pada id
              }}
            >
              <Ionicons name="chevron-back" size={20} color="#D4AF5F" />
              <Text style={styles.navText}>Sebelumnya</Text>
            </Pressable>
          )}
          <View style={{ flex: 1 }} />
          <Pressable
            style={styles.navButton}
            onPress={() => {
              router.setParams({ id: String(doa.id + 1) });
            }}
          >
            <Text style={styles.navText}>Selanjutnya</Text>
            <Ionicons name="chevron-forward" size={20} color="#D4AF5F" />
          </Pressable>
        </View>
      </ScrollView>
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

  // Content
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 32,
    gap: 20,
  },

  // Title
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  doaTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#F0EAD6",
    flex: 1,
    marginRight: 12,
  },
  idBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: "rgba(212,175,95,0.1)",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.2)",
  },
  idText: {
    fontSize: 12,
    color: "#D4AF5F",
    fontWeight: "600",
  },

  // Arab Card
  arabCard: {
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 8,
  },
  arabText: {
    fontFamily: "serif",
    fontSize: 28,
    color: "#F0EAD6",
    textAlign: "center",
    lineHeight: 45,
    letterSpacing: 0.5,
  },

  // Info Card (Latin & Terjemahan)
  infoCard: {
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.1)",
    gap: 12,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(212,175,95,0.15)",
    paddingBottom: 10,
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#D4AF5F",
  },
  latinText: {
    fontSize: 16,
    color: "rgba(240,234,214,0.7)",
    fontStyle: "italic",
    lineHeight: 24,
  },
  terjemahText: {
    fontSize: 16,
    color: "rgba(240,234,214,0.9)",
    lineHeight: 24,
  },

  // Navigation Footer
  navigationFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "rgba(212,175,95,0.15)",
  },
  navButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "rgba(212,175,95,0.08)",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.2)",
  },
  navText: {
    fontSize: 13,
    color: "#D4AF5F",
    fontWeight: "500",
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
});