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

// ============================================================
// SECTION 1: TYPES
// ============================================================

interface Surah {
  nomor: number;
  nama: string;
  nama_latin: string;
  jumlah_ayat: number;
  tempat_turun: string;
  arti: string;
}

// ============================================================
// SECTION 2: MAIN SCREEN
// ============================================================

export default function QuranScreen() {
  const router = useRouter();
  const [surahList, setSurahList] = useState<Surah[]>([]);
  const [filtered, setFiltered]   = useState<Surah[]>([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState<string | null>(null);
  const [search, setSearch]       = useState("");

  const fetchSurah = async () => {
    try {
      setError(null);
      const res = await fetch("https://quran-api.santrikoding.com/api/surah");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: Surah[] = await res.json();
      setSurahList(data);
      setFiltered(data);
    } catch {
      setError("Gagal memuat daftar surah. Periksa koneksi internet.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSurah(); }, []);

  useEffect(() => {
    const q = search.toLowerCase().trim();
    setFiltered(
      !q
        ? surahList
        : surahList.filter(
            (s) =>
              s.nama_latin.toLowerCase().includes(q) ||
              s.arti.toLowerCase().includes(q) ||
              String(s.nomor).includes(q),
          ),
    );
  }, [search, surahList]);

  const renderItem = ({ item }: { item: Surah }) => (
    <Pressable
      style={({ pressed }) => [s.card, pressed && s.cardPressed]}
      onPress={() =>
        router.push({ pathname: "/detail-surah", params: { nomor: item.nomor } })
      }
    >
      <View style={s.numBadge}>
        <Text style={s.numTxt}>{item.nomor}</Text>
      </View>
      <View style={s.info}>
        <Text style={s.latinName}>{item.nama_latin}</Text>
        <Text style={s.arti} numberOfLines={1}>{item.arti}</Text>
        <View style={s.metaRow}>
          <View style={s.metaBadge}>
            <Ionicons
              name={item.tempat_turun === "mekah" ? "home-outline" : "business-outline"}
              size={10}
              color="rgba(212,175,95,0.8)"
            />
            <Text style={s.metaTxt}>
              {item.tempat_turun === "mekah" ? "Makkiyah" : "Madaniyah"}
            </Text>
          </View>
          <Text style={s.metaDot}>·</Text>
          <Text style={s.metaAyat}>{item.jumlah_ayat} Ayat</Text>
        </View>
      </View>
      <View style={s.rightCol}>
        <Text style={s.arabicName}>{item.nama}</Text>
        <Ionicons name="chevron-forward" size={16} color="rgba(212,175,95,0.35)" />
      </View>
    </Pressable>
  );

  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0D1B2A" />

      {/* ══ HEADER ══ */}
      <View style={s.header}>
        {/* Baris judul + icon actions */}
        <View style={s.headerTop}>
          <View>
            <Text style={s.headerTitle}>Al-Qur'an</Text>
            <Text style={s.headerSub}>114 Surah · Bacaan Mulia</Text>
          </View>

          {/* Icon Simpan + Settings */}
          <View style={s.headerActions}>
            <Pressable
              style={s.iconBtn}
              onPress={() => router.push("/simpan-surat")}
            >
              <Ionicons name="bookmark-outline" size={20} color="#D4AF5F" />
            </Pressable>
            <Pressable
              style={s.iconBtn}
              onPress={() => router.push("/pengaturan-alquran")}
            >
              <Ionicons name="settings-outline" size={20} color="rgba(240,234,214,0.5)" />
            </Pressable>
          </View>
        </View>

        {/* Search bar */}
        <View style={s.searchWrap}>
          <Ionicons name="search-outline" size={16} color="rgba(240,234,214,0.4)" />
          <TextInput
            style={s.searchInput}
            placeholder="Cari surah, arti..."
            placeholderTextColor="rgba(240,234,214,0.25)"
            value={search}
            onChangeText={setSearch}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={16} color="rgba(240,234,214,0.35)" />
            </Pressable>
          )}
        </View>
      </View>

      {/* ══ STATES ══ */}
      {loading && (
        <View style={s.centered}>
          <ActivityIndicator size="large" color="#D4AF5F" />
          <Text style={s.loadTxt}>Memuat surah...</Text>
        </View>
      )}

      {error && !loading && (
        <View style={s.centered}>
          <Ionicons name="cloud-offline-outline" size={40} color="rgba(240,234,214,0.3)" />
          <Text style={s.errTxt}>{error}</Text>
          <Pressable style={s.retryBtn} onPress={() => { setLoading(true); fetchSurah(); }}>
            <Text style={s.retryTxt}>Coba Lagi</Text>
          </Pressable>
        </View>
      )}

      {!loading && !error && (
        <FlatList
          data={filtered}
          keyExtractor={(item) => String(item.nomor)}
          renderItem={renderItem}
          contentContainerStyle={s.listContent}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
          ListHeaderComponent={
            !search ? (
              <Text style={s.listCount}>{surahList.length} surah tersedia</Text>
            ) : null
          }
          ListEmptyComponent={
            <View style={s.centered}>
              <Ionicons name="search-outline" size={36} color="rgba(240,234,214,0.2)" />
              <Text style={s.errTxt}>"{search}" tidak ditemukan</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

// ============================================================
// SECTION 3: STYLES
// ============================================================

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0B1520" },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingBottom: 60,
  },

  // ── Header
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
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#F0EAD6",
    letterSpacing: -0.5,
  },
  headerSub: {
    fontSize: 13,
    color: "rgba(240,234,214,0.4)",
    marginTop: 3,
  },
  headerActions: {
    flexDirection: "row",
    gap: 8,
    marginTop: 4,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "rgba(212,175,95,0.08)",
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },

  // ── Search
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.15)",
    paddingHorizontal: 14,
    height: 46,
    gap: 10,
  },
  searchInput: { flex: 1, fontSize: 14, color: "#F0EAD6", height: "100%" },

  // ── List
  listContent: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 32 },
  listCount: {
    fontSize: 12,
    color: "rgba(240,234,214,0.3)",
    marginBottom: 12,
    marginLeft: 2,
  },

  // ── Card
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.1)",
    padding: 14,
    gap: 14,
  },
  cardPressed: {
    backgroundColor: "rgba(212,175,95,0.08)",
    transform: [{ scale: 0.98 }],
  },
  numBadge: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "rgba(212,175,95,0.12)",
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.2)",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  numTxt: { fontSize: 14, fontWeight: "700", color: "#D4AF5F" },
  info: { flex: 1 },
  latinName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#F0EAD6",
    marginBottom: 2,
    letterSpacing: -0.2,
  },
  arti: { fontSize: 12, color: "rgba(240,234,214,0.45)", marginBottom: 6 },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  metaBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: "rgba(212,175,95,0.08)",
  },
  metaTxt: { fontSize: 10.5, color: "rgba(212,175,95,0.7)", fontWeight: "600" },
  metaDot: { color: "rgba(240,234,214,0.2)", fontSize: 12 },
  metaAyat: { fontSize: 11, color: "rgba(240,234,214,0.35)" },
  rightCol: { alignItems: "flex-end", gap: 8 },
  arabicName: { fontFamily: "serif", fontSize: 20, color: "#D4AF5F", opacity: 0.9 },

  // ── States
  loadTxt: { color: "rgba(240,234,214,0.4)", fontSize: 13 },
  errTxt: {
    color: "rgba(240,234,214,0.5)",
    fontSize: 13,
    textAlign: "center",
    paddingHorizontal: 20,
  },
  retryBtn: {
    marginTop: 4,
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: "rgba(212,175,95,0.15)",
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.3)",
  },
  retryTxt: { color: "#D4AF5F", fontWeight: "600", fontSize: 13 },
});