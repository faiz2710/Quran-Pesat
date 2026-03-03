/**
 * ============================================================
 * detail-surah.tsx
 * Detail halaman surah + fitur simpan/bookmark
 * Pakai: @react-native-async-storage/async-storage
 * Install: npx expo install @react-native-async-storage/async-storage
 * ============================================================
 */

import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState, useCallback } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ToastAndroid,
  Platform,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

// ============================================================
// SECTION 1: TYPES
// ============================================================

interface Ayat {
  id: number;
  surah: number;
  nomor: number;
  ar: string;
  tr: string;
  idn: string;
}

interface SurahDetail {
  nomor: number;
  nama: string;
  nama_latin: string;
  jumlah_ayat: number;
  tempat_turun: string;
  arti: string;
  deskripsi: string;
  audio: string;
  ayat: Ayat[];
}

// Data minimal yang disimpan ke AsyncStorage (hemat space)
interface SavedSurah {
  nomor: number;
  nama: string;
  nama_latin: string;
  arti: string;
  jumlah_ayat: number;
  savedAt: number; // timestamp
}

// ============================================================
// SECTION 2: CONSTANTS
// ============================================================

const STORAGE_KEY = "saved_surahs";

const COLORS = {
  bg:           "#0B1520",
  card:         "#0D1B2A",
  gold:         "#D4AF5F",
  goldLight:    "#E6C87C",
  goldSubtle:   "rgba(212,175,95,0.12)",
  goldBorder:   "rgba(212,175,95,0.15)",
  goldBorder2:  "rgba(212,175,95,0.08)",
  goldGlow:     "rgba(212,175,95,0.3)",
  text:         "#F0EAD6",
  textDim:      "rgba(240,234,214,0.45)",
  textMuted:    "rgba(240,234,214,0.35)",
  textBody:     "rgba(240,234,214,0.8)",
  saved:        "#C9A84C",
};

// ============================================================
// SECTION 3: HELPER FUNCTIONS
// ============================================================

/** Bersihkan tag HTML dari string */
const stripHtml = (html: string): string => {
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
};

/** Tampilkan notif singkat (Toast di Android, Alert di iOS) */
const showToast = (message: string) => {
  if (Platform.OS === "android") {
    ToastAndroid.show(message, ToastAndroid.SHORT);
  } else {
    Alert.alert("", message, [{ text: "OK" }]);
  }
};

// ============================================================
// SECTION 4: ASYNC STORAGE HELPERS
// ============================================================

/** Ambil semua surah tersimpan */
const getSavedSurahs = async (): Promise<SavedSurah[]> => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

/** Cek apakah surah dengan nomor tertentu sudah tersimpan */
const isSurahSaved = async (nomor: number): Promise<boolean> => {
  const saved = await getSavedSurahs();
  return saved.some((s) => s.nomor === nomor);
};

/** Simpan surah */
const saveSurah = async (surah: SavedSurah): Promise<void> => {
  const saved = await getSavedSurahs();
  const exists = saved.some((s) => s.nomor === surah.nomor);
  if (!exists) {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([...saved, surah]));
  }
};

/** Hapus surah dari simpanan */
const removeSurah = async (nomor: number): Promise<void> => {
  const saved = await getSavedSurahs();
  const filtered = saved.filter((s) => s.nomor !== nomor);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

// ============================================================
// SECTION 5: SUB-COMPONENTS
// ============================================================

// ─────────────────────────────────────
// 5a. Bookmark Button
// ─────────────────────────────────────

type BookmarkButtonProps = {
  isSaved: boolean;
  loading: boolean;
  onPress: () => void;
};

function BookmarkButton({ isSaved, loading, onPress }: BookmarkButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={loading}
      style={[styles.bookmarkBtn, isSaved && styles.bookmarkBtnSaved]}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator size="small" color={COLORS.gold} />
      ) : (
        <>
          <Ionicons
            name={isSaved ? "bookmark" : "bookmark-outline"}
            size={18}
            color={isSaved ? COLORS.bg : COLORS.gold}
          />
          <Text style={[styles.bookmarkText, isSaved && styles.bookmarkTextSaved]}>
            {isSaved ? "Tersimpan" : "Simpan"}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}

// ─────────────────────────────────────
// 5b. Ayat Card
// ─────────────────────────────────────

type AyatCardProps = {
  item: Ayat;
  isExpanded: boolean;
  onPress: (nomor: number) => void;
};

function AyatCard({ item, isExpanded, onPress }: AyatCardProps) {
  const cleanLatin = stripHtml(item.tr);
  const cleanTerjemahan = stripHtml(item.idn);

  return (
    <Pressable
      style={[styles.ayatCard, isExpanded && styles.ayatCardExpanded]}
      onPress={() => onPress(item.nomor)}
    >
      {/* Nomor ayat + teks Arab */}
      <View style={styles.ayatHeader}>
        <View style={styles.ayatNumberBadge}>
          <Text style={styles.ayatNumber}>{item.nomor}</Text>
        </View>
        <Text style={styles.ayatArabic}>{item.ar}</Text>
      </View>

      {/* Latin + Terjemahan */}
      <View style={styles.ayatTranslations}>
        <Text style={styles.ayatLatin} numberOfLines={isExpanded ? undefined : 1}>
          {cleanLatin}
        </Text>
        <Text style={styles.ayatTerjemahan} numberOfLines={isExpanded ? undefined : 2}>
          {cleanTerjemahan}
        </Text>
      </View>

      {!isExpanded && (
        <Text style={styles.expandHint}>Ketuk untuk melihat lengkap ›</Text>
      )}
    </Pressable>
  );
}

// ─────────────────────────────────────
// 5c. Surah Info Card (header FlatList)
// ─────────────────────────────────────

type SurahHeaderProps = {
  surah: SurahDetail;
  isSaved: boolean;
  saveLoading: boolean;
  onBack: () => void;
  onToggleSave: () => void;
};

function SurahHeader({ surah, isSaved, saveLoading, onBack, onToggleSave }: SurahHeaderProps) {
  return (
    <>
      {/* Baris: Back + Bookmark */}
      <View style={styles.topBar}>
        <Pressable style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backIcon}>‹</Text>
          <Text style={styles.backText}>Kembali</Text>
        </Pressable>

        <BookmarkButton
          isSaved={isSaved}
          loading={saveLoading}
          onPress={onToggleSave}
        />
      </View>

      {/* Info card */}
      <View style={styles.infoCard}>
        <Text style={styles.surahArabic}>{surah.nama}</Text>
        <Text style={styles.surahLatin}>{surah.nama_latin}</Text>
        <Text style={styles.surahArti}>{surah.arti}</Text>

        <View style={styles.metaDivider} />

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Text style={styles.metaValue}>{surah.nomor}</Text>
            <Text style={styles.metaLabel}>Nomor</Text>
          </View>
          <View style={styles.metaDiv} />
          <View style={styles.metaItem}>
            <Text style={styles.metaValue}>{surah.jumlah_ayat}</Text>
            <Text style={styles.metaLabel}>Ayat</Text>
          </View>
          <View style={styles.metaDiv} />
          <View style={styles.metaItem}>
            <Text style={styles.metaValue}>
              {surah.tempat_turun === "mekah" ? "Makkiyah" : "Madaniyah"}
            </Text>
            <Text style={styles.metaLabel}>Golongan</Text>
          </View>
        </View>
      </View>

      {/* Bismillah — kecuali Al-Fatihah (1) dan At-Taubah (9) */}
      {surah.nomor !== 1 && surah.nomor !== 9 && (
        <View style={styles.bismillahWrapper}>
          <Text style={styles.bismillahText}>
            بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ
          </Text>
        </View>
      )}

      <Text style={styles.ayatListTitle}>Daftar Ayat</Text>
    </>
  );
}

// ============================================================
// SECTION 6: MAIN SCREEN
// ============================================================

export default function DetailSurahScreen() {
  const { nomor } = useLocalSearchParams<{ nomor: string }>();
  const router = useRouter();

  const [surah, setSurah]               = useState<SurahDetail | null>(null);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState<string | null>(null);
  const [expandedAyat, setExpandedAyat] = useState<number | null>(null);

  // State untuk fitur simpan
  const [isSaved, setIsSaved]         = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);

  // ── Fetch detail surah
  useEffect(() => {
    if (!nomor) return;

    const fetchDetail = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://quran-api.santrikoding.com/api/surah/${nomor}?t=${Date.now()}`
        );
        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
        const data: SurahDetail = await response.json();
        setSurah(data);
      } catch (err) {
        console.error("Error fetch:", err);
        setError("Gagal memuat detail surah");
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [nomor]);

  // ── Cek apakah sudah tersimpan saat surah berhasil dimuat
  useEffect(() => {
    if (!surah) return;
    isSurahSaved(surah.nomor).then(setIsSaved);
  }, [surah]);

  // ── Toggle simpan / hapus simpanan
  const handleToggleSave = useCallback(async () => {
    if (!surah) return;
    setSaveLoading(true);

    try {
      if (isSaved) {
        await removeSurah(surah.nomor);
        setIsSaved(false);
        showToast(`${surah.nama_latin} dihapus dari simpanan`);
      } else {
        await saveSurah({
          nomor:       surah.nomor,
          nama:        surah.nama,
          nama_latin:  surah.nama_latin,
          arti:        surah.arti,
          jumlah_ayat: surah.jumlah_ayat,
          savedAt:     Date.now(),
        });
        setIsSaved(true);
        showToast(`${surah.nama_latin} disimpan ✓`);
      }
    } catch {
      showToast("Gagal menyimpan, coba lagi");
    } finally {
      setSaveLoading(false);
    }
  }, [surah, isSaved]);

  // ── Toggle expand ayat
  const handleAyatPress = useCallback((nomor: number) => {
    setExpandedAyat((prev) => (prev === nomor ? null : nomor));
  }, []);

  // ── Loading state
  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <StatusBar barStyle="light-content" backgroundColor="#0D1B2A" />
        <ActivityIndicator size="large" color={COLORS.gold} />
        <Text style={styles.loadingText}>Memuat surah...</Text>
      </View>
    );
  }

  // ── Error state
  if (error || !surah) {
    return (
      <View style={[styles.container, styles.centered]}>
        <StatusBar barStyle="light-content" backgroundColor="#0D1B2A" />
        <Text style={styles.errorEmoji}>⚠️</Text>
        <Text style={styles.errorText}>{error ?? "Surah tidak ditemukan"}</Text>
        <Pressable style={styles.retryBtn} onPress={() => router.back()}>
          <Text style={styles.retryText}>← Kembali</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0D1B2A" />

      <FlatList
        data={surah.ayat}
        keyExtractor={(item) => String(item.nomor)}
        renderItem={({ item }) => (
          <AyatCard
            item={item}
            isExpanded={expandedAyat === item.nomor}
            onPress={handleAyatPress}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <SurahHeader
            surah={surah}
            isSaved={isSaved}
            saveLoading={saveLoading}
            onBack={() => router.back()}
            onToggleSave={handleToggleSave}
          />
        }
      />
    </View>
  );
}

// ============================================================
// SECTION 7: STYLES
// ============================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  centered: {
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },

  // ── Top bar (back + bookmark)
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 54,
    paddingBottom: 16,
  },

  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  backIcon: {
    fontSize: 24,
    color: COLORS.gold,
    lineHeight: 24,
  },
  backText: {
    fontSize: 15,
    color: COLORS.gold,
    fontWeight: "600",
  },

  // ── Bookmark button
  bookmarkBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
    backgroundColor: COLORS.goldSubtle,
  },
  bookmarkBtnSaved: {
    backgroundColor: COLORS.gold,
    borderColor: COLORS.gold,
  },
  bookmarkText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.gold,
  },
  bookmarkTextSaved: {
    color: COLORS.bg,
  },

  // ── Info card
  infoCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
    marginBottom: 16,
  },
  surahArabic: {
    fontFamily: "serif",
    fontSize: 36,
    color: COLORS.gold,
    marginBottom: 6,
    textShadowColor: COLORS.goldGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  surahLatin: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  surahArti: {
    fontSize: 14,
    color: COLORS.textDim,
    marginBottom: 20,
  },
  metaDivider: {
    width: "80%",
    height: 1,
    backgroundColor: COLORS.goldBorder,
    marginBottom: 20,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  metaItem: {
    flex: 1,
    alignItems: "center",
    gap: 3,
  },
  metaDiv: {
    width: 1,
    height: 32,
    backgroundColor: COLORS.goldBorder,
  },
  metaValue: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.gold,
  },
  metaLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    letterSpacing: 0.3,
  },

  // ── Bismillah
  bismillahWrapper: {
    alignItems: "center",
    paddingVertical: 20,
    marginBottom: 4,
  },
  bismillahText: {
    fontFamily: "serif",
    fontSize: 22,
    color: COLORS.gold,
    letterSpacing: 1,
    opacity: 0.9,
  },

  ayatListTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.textMuted,
    marginBottom: 12,
    letterSpacing: 0.3,
  },

  // ── List
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  separator: {
    height: 10,
  },

  // ── Ayat card
  ayatCard: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.goldBorder2,
    padding: 16,
    gap: 12,
  },
  ayatCardExpanded: {
    borderColor: COLORS.goldBorder,
    backgroundColor: "rgba(212,175,95,0.05)",
  },
  ayatHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  ayatNumberBadge: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: COLORS.goldSubtle,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.2)",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  ayatNumber: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.gold,
  },
  ayatArabic: {
    flex: 1,
    fontFamily: "serif",
    fontSize: 20,
    color: COLORS.text,
    textAlign: "right",
    lineHeight: 36,
    opacity: 0.95,
  },
  ayatTranslations: {
    gap: 6,
  },
  ayatLatin: {
    fontSize: 14,
    color: COLORS.goldLight,
    fontWeight: "500",
    fontStyle: "italic",
    lineHeight: 22,
    backgroundColor: "rgba(212,175,95,0.05)",
    padding: 8,
    borderRadius: 8,
    marginTop: 4,
  },
  ayatTerjemahan: {
    fontSize: 13.5,
    color: COLORS.textBody,
    lineHeight: 21,
    backgroundColor: "rgba(255,255,255,0.02)",
    padding: 8,
    borderRadius: 8,
  },
  expandHint: {
    fontSize: 11,
    color: "rgba(212,175,95,0.45)",
    textAlign: "right",
    marginTop: 4,
  },

  // ── States
  loadingText: {
    color: COLORS.textDim,
    fontSize: 13,
    marginTop: 8,
  },
  errorEmoji: {
    fontSize: 36,
  },
  errorText: {
    color: "rgba(240,234,214,0.5)",
    fontSize: 13,
    textAlign: "center",
    paddingHorizontal: 30,
  },
  retryBtn: {
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 10,
    backgroundColor: COLORS.goldSubtle,
    borderWidth: 1,
    borderColor: COLORS.goldBorder,
  },
  retryText: {
    color: COLORS.gold,
    fontWeight: "600",
    fontSize: 13,
  },
});