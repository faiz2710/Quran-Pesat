/**
 * ============================================================
 * simpan-surat.tsx
 * Halaman daftar surah yang sudah disimpan / di-bookmark
 * Pakai: @react-native-async-storage/async-storage
 * ============================================================
 */

import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  Alert,
  FlatList,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";

// ============================================================
// SECTION 1: TYPES
// ============================================================

interface SavedSurah {
  nomor: number;
  nama: string;
  nama_latin: string;
  arti: string;
  jumlah_ayat: number;
  savedAt: number;
}

// ============================================================
// SECTION 2: CONSTANTS
// ============================================================

const STORAGE_KEY = "saved_surahs";

const C = {
  bg:          "#0B1520",
  card:        "#0D1B2A",
  gold:        "#D4AF5F",
  goldSubtle:  "rgba(212,175,95,0.10)",
  goldBorder:  "rgba(212,175,95,0.15)",
  goldBorder2: "rgba(212,175,95,0.08)",
  text:        "#F0EAD6",
  textDim:     "rgba(240,234,214,0.45)",
  textMuted:   "rgba(240,234,214,0.28)",
  danger:      "rgba(229,62,62,0.85)",
};

// ============================================================
// SECTION 3: STORAGE HELPERS
// ============================================================

const getSavedSurahs = async (): Promise<SavedSurah[]> => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const removeSurah = async (nomor: number): Promise<SavedSurah[]> => {
  const saved = await getSavedSurahs();
  const filtered = saved.filter((s) => s.nomor !== nomor);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return filtered;
};

const clearAllSaved = async (): Promise<void> => {
  await AsyncStorage.removeItem(STORAGE_KEY);
};

// ============================================================
// SECTION 4: HELPER FUNCTIONS
// ============================================================

/** Format timestamp ke tanggal simpan yang readable */
const formatSavedDate = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// ============================================================
// SECTION 5: SUB-COMPONENTS
// ============================================================

// ─────────────────────────────────────
// 5a. Surah Card
// ─────────────────────────────────────

type SavedCardProps = {
  item: SavedSurah;
  onPress: (nomor: number) => void;
  onRemove: (nomor: number) => void;
};

function SavedCard({ item, onPress, onRemove }: SavedCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [s.card, pressed && s.cardPressed]}
      onPress={() => onPress(item.nomor)}
    >
      {/* Nomor badge */}
      <View style={s.numBadge}>
        <Text style={s.numTxt}>{item.nomor}</Text>
      </View>

      {/* Info */}
      <View style={s.info}>
        <Text style={s.latinName}>{item.nama_latin}</Text>
        <Text style={s.arti} numberOfLines={1}>{item.arti}</Text>
        <View style={s.metaRow}>
          <Ionicons name="bookmark" size={10} color={C.gold} />
          <Text style={s.savedDate}>Disimpan {formatSavedDate(item.savedAt)}</Text>
          <Text style={s.metaDot}>·</Text>
          <Text style={s.metaAyat}>{item.jumlah_ayat} Ayat</Text>
        </View>
      </View>

      {/* Kanan: nama arab + tombol hapus */}
      <View style={s.rightCol}>
        <Text style={s.arabicName}>{item.nama}</Text>
        <TouchableOpacity
          onPress={() => onRemove(item.nomor)}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          style={s.removeBtn}
        >
          <Ionicons name="trash-outline" size={14} color={C.danger} />
        </TouchableOpacity>
      </View>
    </Pressable>
  );
}

// ─────────────────────────────────────
// 5b. Empty State
// ─────────────────────────────────────

type EmptyStateProps = {
  onBrowse: () => void;
};

function EmptyState({ onBrowse }: EmptyStateProps) {
  return (
    <View style={s.emptyWrap}>
      <View style={s.emptyIconWrap}>
        <Ionicons name="bookmark-outline" size={40} color={C.gold} />
      </View>
      <Text style={s.emptyTitle}>Belum ada surah tersimpan</Text>
      <Text style={s.emptyDesc}>
        Buka halaman detail surah lalu tap tombol{" "}
        <Text style={{ color: C.gold, fontWeight: "600" }}>Simpan</Text>{" "}
        untuk menambahkannya ke sini.
      </Text>
      <TouchableOpacity style={s.browseBtn} onPress={onBrowse}>
        <Ionicons name="book-outline" size={15} color={C.bg} />
        <Text style={s.browseTxt}>Jelajahi Surah</Text>
      </TouchableOpacity>
    </View>
  );
}

// ============================================================
// SECTION 6: MAIN SCREEN
// ============================================================

export default function SimpanSuratScreen() {
  const router = useRouter();
  const [savedList, setSavedList] = useState<SavedSurah[]>([]);
  const [loading, setLoading]     = useState(true);

  // ── Load ulang setiap kali halaman ini difokus (misal balik dari detail)
  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      getSavedSurahs()
        .then((data) => {
          // Urutkan dari yang terbaru disimpan
          const sorted = [...data].sort((a, b) => b.savedAt - a.savedAt);
          setSavedList(sorted);
        })
        .finally(() => setLoading(false));
    }, [])
  );

  // ── Navigasi ke detail surah
  const handleOpenSurah = (nomor: number) => {
    router.push({ pathname: "/detail-surah", params: { nomor } });
  };

  // ── Hapus satu surah dari simpanan
  const handleRemove = (nomor: number) => {
    const surah = savedList.find((s) => s.nomor === nomor);
    Alert.alert(
      "Hapus Simpanan",
      `Hapus ${surah?.nama_latin ?? "surah ini"} dari daftar simpanan?`,
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus",
          style: "destructive",
          onPress: async () => {
            const updated = await removeSurah(nomor);
            setSavedList(updated.sort((a, b) => b.savedAt - a.savedAt));
          },
        },
      ]
    );
  };

  // ── Hapus semua simpanan
  const handleClearAll = () => {
    Alert.alert(
      "Hapus Semua",
      "Semua surah tersimpan akan dihapus. Lanjutkan?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus Semua",
          style: "destructive",
          onPress: async () => {
            await clearAllSaved();
            setSavedList([]);
          },
        },
      ]
    );
  };

  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0D1B2A" />

      {/* ══ HEADER ══ */}
      <View style={s.header}>
        <View style={s.headerTop}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={s.backBtn}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons name="arrow-back" size={22} color={C.text} />
          </TouchableOpacity>

          <View style={s.headerCenter}>
            <Text style={s.headerTitle}>Surah Tersimpan</Text>
            <Text style={s.headerSub}>
              {loading ? "Memuat..." : `${savedList.length} surah`}
            </Text>
          </View>

          {/* Tombol hapus semua — hanya tampil jika ada isi */}
          {savedList.length > 0 ? (
            <TouchableOpacity
              onPress={handleClearAll}
              style={s.clearBtn}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons name="trash-outline" size={18} color={C.danger} />
            </TouchableOpacity>
          ) : (
            <View style={{ width: 38 }} />
          )}
        </View>
      </View>

      {/* ══ LIST / EMPTY ══ */}
      {!loading && savedList.length === 0 ? (
        <EmptyState onBrowse={() => router.back()} />
      ) : (
        <FlatList
          data={savedList}
          keyExtractor={(item) => String(item.nomor)}
          renderItem={({ item }) => (
            <SavedCard
              item={item}
              onPress={handleOpenSurah}
              onRemove={handleRemove}
            />
          )}
          contentContainerStyle={s.listContent}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
          ListHeaderComponent={
            savedList.length > 0 ? (
              <Text style={s.listCount}>
                {savedList.length} surah · diurutkan terbaru
              </Text>
            ) : null
          }
        />
      )}
    </View>
  );
}

// ============================================================
// SECTION 7: STYLES
// ============================================================

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },

  // ── Header
  header: {
    backgroundColor: C.card,
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: C.goldSubtle,
    borderWidth: 1,
    borderColor: C.goldBorder,
    alignItems: "center",
    justifyContent: "center",
  },
  headerCenter: { flex: 1, alignItems: "center" },
  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: C.text,
    letterSpacing: -0.3,
  },
  headerSub: {
    fontSize: 12,
    color: C.textMuted,
    marginTop: 2,
  },
  clearBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "rgba(229,62,62,0.08)",
    borderWidth: 1,
    borderColor: "rgba(229,62,62,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },

  // ── List
  listContent: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 40 },
  listCount: {
    fontSize: 12,
    color: C.textMuted,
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
    borderColor: C.goldBorder2,
    padding: 14,
    gap: 14,
  },
  cardPressed: {
    backgroundColor: "rgba(212,175,95,0.07)",
    transform: [{ scale: 0.98 }],
  },
  numBadge: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: C.goldSubtle,
    borderWidth: 1,
    borderColor: C.goldBorder,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  numTxt: { fontSize: 14, fontWeight: "700", color: C.gold },
  info: { flex: 1 },
  latinName: {
    fontSize: 15,
    fontWeight: "700",
    color: C.text,
    marginBottom: 2,
    letterSpacing: -0.2,
  },
  arti: { fontSize: 12, color: C.textDim, marginBottom: 6 },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  savedDate: { fontSize: 11, color: C.textMuted },
  metaDot: { color: C.textMuted, fontSize: 12 },
  metaAyat: { fontSize: 11, color: C.textMuted },
  rightCol: { alignItems: "flex-end", gap: 10 },
  arabicName: { fontFamily: "serif", fontSize: 20, color: C.gold, opacity: 0.9 },
  removeBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "rgba(229,62,62,0.08)",
    alignItems: "center",
    justifyContent: "center",
  },

  // ── Empty state
  emptyWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    gap: 12,
    paddingBottom: 60,
  },
  emptyIconWrap: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: C.goldSubtle,
    borderWidth: 1,
    borderColor: C.goldBorder,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: C.text,
    textAlign: "center",
  },
  emptyDesc: {
    fontSize: 13,
    color: C.textDim,
    textAlign: "center",
    lineHeight: 20,
  },
  browseBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 8,
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 12,
    backgroundColor: C.gold,
  },
  browseTxt: {
    color: C.bg,
    fontWeight: "700",
    fontSize: 14,
  },
});