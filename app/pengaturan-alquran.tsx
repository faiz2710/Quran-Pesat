import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  Switch,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// ===================== WARNA DARK MODE =====================
const COLORS = {
  background: "#0A0F1A",
  surface: "#151E2C",
  card: "#1A2535",
  cardLight: "#253141",
  white: "#FFFFFF",
  textPrimary: "#FFFFFF",
  textSecondary: "#B0B8C5",
  textMuted: "#6B7A8F",
  accent: "#D4AF5F",
  accentLight: "rgba(212, 175, 95, 0.15)",
  border: "rgba(212, 175, 95, 0.1)",
  iconBg: "#1E2A3A",
  switchTrack: "#2A3545",
  switchActive: "#D4AF5F",
};

// ===================== SECTION HEADER =====================
function SectionHeader({ title }: { title: string }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionLine} />
    </View>
  );
}

// ===================== SETTING ROW =====================
function SettingRow({
  icon,
  label,
  value,
  onPress,
  type = "arrow",
  toggleValue,
  onToggle,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  onPress?: () => void;
  type?: "arrow" | "toggle" | "info";
  toggleValue?: boolean;
  onToggle?: (val: boolean) => void;
}) {
  return (
    <TouchableOpacity
      style={styles.settingRow}
      onPress={onPress}
      activeOpacity={type === "toggle" ? 1 : 0.7}
      disabled={type === "toggle"}
    >
      <View style={styles.settingLeft}>
        <View style={styles.iconContainer}>
          <Ionicons name={icon} size={20} color={COLORS.accent} />
        </View>
        <Text style={styles.settingLabel}>{label}</Text>
      </View>

      <View style={styles.settingRight}>
        {value && <Text style={styles.settingValue}>{value}</Text>}
        
        {type === "toggle" ? (
          <Switch
            value={toggleValue}
            onValueChange={onToggle}
            trackColor={{ false: COLORS.switchTrack, true: COLORS.accent }}
            thumbColor={COLORS.white}
            ios_backgroundColor={COLORS.switchTrack}
          />
        ) : type === "info" ? (
          <Ionicons name="information-circle-outline" size={18} color={COLORS.textMuted} />
        ) : (
          <Ionicons name="chevron-forward-outline" size={18} color={COLORS.textMuted} />
        )}
      </View>
    </TouchableOpacity>
  );
}

// ===================== MAIN SCREEN =====================
export default function PengaturanAlQuranScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // State untuk toggle
  const [hideLatinArti, setHideLatinArti] = useState(false);
  const [warnaTajwid, setWarnaTajwid] = useState(false);
  const [suaraAktif, setSuaraAktif] = useState(true);
  const [autoPlayAudio, setAutoPlayAudio] = useState(false);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pengaturan Al-Qur'an</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* =============== TAMPILAN =============== */}
        <View style={styles.section}>
          <SectionHeader title="TAMPILAN" />

          <View style={styles.card}>
            <SettingRow
              icon="eye-outline"
              label="Mode Al-Qur'an"
              value="Sembunyikan latin & arti"
              type="toggle"
              toggleValue={hideLatinArti}
              onToggle={setHideLatinArti}
            />
            <View style={styles.divider} />
            <SettingRow
              icon="color-palette-outline"
              label="Warna Tajwid"
              value="unduh sekali"
              type="toggle"
              toggleValue={warnaTajwid}
              onToggle={setWarnaTajwid}
            />
          </View>
        </View>

        {/* =============== AUDIO =============== */}
        <View style={styles.section}>
          <SectionHeader title="AUDIO" />

          <View style={styles.card}>
            <SettingRow
              icon="volume-high-outline"
              label="Suara Aktif"
              type="toggle"
              toggleValue={suaraAktif}
              onToggle={setSuaraAktif}
            />
            <View style={styles.divider} />
            <SettingRow
              icon="play-outline"
              label="Auto Play Audio"
              value="Putar audio otomatis saat buka surah"
              type="toggle"
              toggleValue={autoPlayAudio}
              onToggle={setAutoPlayAudio}
            />
          </View>
        </View>

        {/* =============== LAINNYA =============== */}
        <View style={styles.section}>
          <SectionHeader title="LAINNYA" />

          <View style={styles.card}>
            <SettingRow
              icon="bookmark-outline"
              label="Bookmark"
              value="Lihat ayat yang disimpan"
              type="arrow"
            onPress={() => router.push("/simpan-surat")}
            />
          </View>
        </View>

        {/* Catatan download tajwid */}
        {!warnaTajwid && (
          <View style={styles.noteCard}>
            <Ionicons name="cloud-download-outline" size={16} color={COLORS.accent} />
            <Text style={styles.noteText}>
              Aktifkan Warna Tajwid untuk mengunduh paket warna (sekitar 5MB)
            </Text>
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Pengaturan akan tersimpan otomatis</Text>
        </View>

      </ScrollView>
    </View>
  );
}

// ===================== STYLES =====================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.white,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  section: {
    marginTop: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.accent,
    letterSpacing: 0.5,
    marginRight: 10,
  },
  sectionLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.accentLight,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.white,
    flex: 1,
  },
  settingRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  settingValue: {
    fontSize: 12,
    color: COLORS.textMuted,
    maxWidth: 150,
    textAlign: "right",
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginLeft: 64,
  },
  noteCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.accentLight,
    borderRadius: 12,
    padding: 14,
    marginTop: 12,
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  noteText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  footer: {
    alignItems: "center",
    marginTop: 30,
    marginBottom: 10,
  },
  footerText: {
    fontSize: 11,
    color: COLORS.textMuted,
    fontStyle: "italic",
  },
});