import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Switch,
  Alert,
  Share,
  Linking,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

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

// ─── Types ───────────────────────────────────────────────
type SettingItem = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  desc?: string;
  type?: "arrow" | "toggle" | "none";
  onPress?: () => void;
  toggleValue?: boolean;
  onToggle?: (val: boolean) => void;
};

type SettingSection = {
  title?: string;
  items: SettingItem[];
};

// ─── Row Item ────────────────────────────────────────────
function SettingRow({
  icon,
  label,
  desc,
  type = "arrow",
  onPress,
  toggleValue,
  onToggle,
  isLast = false,
}: SettingItem & { isLast?: boolean }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={type === "toggle" ? 1 : 0.6}
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: COLORS.border,
        backgroundColor: COLORS.card,
      }}
    >
      {/* Icon circle */}
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          backgroundColor: COLORS.accentLight,
          alignItems: "center",
          justifyContent: "center",
          marginRight: 14,
        }}
      >
        <Ionicons name={icon} size={20} color={COLORS.accent} />
      </View>

      {/* Label + desc */}
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 15, fontWeight: "600", color: COLORS.textPrimary }}>
          {label}
        </Text>
        {!!desc && (
          <Text style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>
            {desc}
          </Text>
        )}
      </View>

      {/* Right: toggle atau chevron */}
      {type === "toggle" ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{ false: COLORS.switchTrack, true: COLORS.accent }}
          thumbColor={COLORS.white}
          ios_backgroundColor={COLORS.switchTrack}
        />
      ) : type === "arrow" ? (
        <Ionicons name="chevron-forward-outline" size={18} color={COLORS.textMuted} />
      ) : null}
    </TouchableOpacity>
  );
}

// ─── Section Card ────────────────────────────────────────
function SettingCard({ items }: { items: SettingItem[] }) {
  return (
    <View
      style={{
        backgroundColor: COLORS.card,
        borderRadius: 16,
        marginHorizontal: 16,
        marginBottom: 8,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: COLORS.border,
      }}
    >
      {items.map((item, i) => (
        <SettingRow key={item.label} {...item} isLast={i === items.length - 1} />
      ))}
    </View>
  );
}

// ─── Main Screen ─────────────────────────────────────────
export default function PengaturanScreen() {
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(true); // Default true karena dark mode

  const sections: SettingSection[] = [
    {
      title: "NOTIFIKASI",
      items: [
        {
          icon: "notifications-outline",
          label: "Pengaturan Notifikasi",
          desc: "Waktu sholat, ayat harian",
          type: "arrow",
          onPress: () => router.push('/notifikasi'),
        },
      ],
    },
    {
      title: "TAMPILAN",
      items: [
        {
          icon: "moon-outline",
          label: "Mode Gelap",
          desc: "Tampilan lebih nyaman di malam hari",
          type: "toggle",
          toggleValue: darkMode,
          onToggle: setDarkMode,
        },
        {
          icon: "text-outline",
          label: "Ukuran Font Arab",
          desc: "Sedang",
          type: "arrow",
          onPress: () => Alert.alert("Font Arab", "Fitur segera hadir"),
        },
      ],
    },
    {
      title: "DUKUNGAN",
      items: [
        {
          icon: "heart-outline",
          label: "Dukung Developer",
          desc: "Kontribusi untuk biaya maintenance & fitur baru",
          type: "arrow",
          onPress: () => router.push('/donasi'),
        },
        {
          icon: "star-outline",
          label: "Beri Rating",
          desc: "Bantu kami dengan memberikan rating",
          type: "arrow",
          onPress: () => Alert.alert("Rating", "Fitur segera hadir"),
        },
        {
          icon: "share-social-outline",
          label: "Bagikan Aplikasi",
          desc: "Ajak teman menggunakan aplikasi ini",
          type: "arrow",
          onPress: async () => {
            try {
              await Share.share({ message: "Coba aplikasi Quran Pesat - Al-Quran digital terbaik!" });
            } catch {}
          },
        },
        {
          icon: "mail-outline",
          label: "Kirim Feedback",
          desc: "Sampaikan saran dan masukan",
          type: "arrow",
          onPress: () => Linking.openURL("mailto:support@itxpro.id?subject=Bantuan%20Quran%20Pesat"),
        },
      ],
    },
    {
      title: "TENTANG",
      items: [
        {
          icon: "information-circle-outline",
          label: "Tentang Aplikasi",
          desc: "Versi 1.0.0",
          type: "arrow",
          onPress: () => Alert.alert("Tentang", "Quran Pesat v1.0.0\nDibuat dengan ❤️ untuk Muslim"),
        },
        {
          icon: "shield-checkmark-outline",
          label: "Kebijakan Privasi",
          type: "arrow",
          onPress: () => router.push('/privasi'),
        },
        {
          icon: "help-circle-outline",
          label: "Bantuan & FAQ",
          type: "arrow",
          onPress: () => router.push('/faq'),
        },
      ],
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

        {/* ── Header ── */}
        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 12,
            paddingBottom: 20,
            borderBottomWidth: 1,
            borderBottomColor: COLORS.border,
            marginBottom: 16,
          }}
        >
          <Text style={{ fontSize: 28, fontWeight: "800", color: COLORS.textPrimary }}>
            Pengaturan
          </Text>
          <Text style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 4 }}>
            Sesuaikan aplikasi sesuai preferensimu
          </Text>
        </View>

        {/* ── Card Masuk Akun ── */}
        <TouchableOpacity
          style={{
            backgroundColor: COLORS.card,
            borderRadius: 20,
            marginHorizontal: 16,
            marginBottom: 24,
            padding: 16,
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 1,
            borderColor: COLORS.border,
          }}
          onPress={() => Alert.alert(
            "Masuk Akun", 
            "Fitur login akun segera hadir. Dengan login, kami bisa sync bookmark dan progress bacaan."
          )}
          activeOpacity={0.7}
        >
          {/* Avatar */}
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              backgroundColor: COLORS.accentLight,
              alignItems: "center",
              justifyContent: "center",
              marginRight: 14,
            }}
          >
            <Ionicons name="person-outline" size={28} color={COLORS.accent} />
          </View>

          {/* Info */}
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: "700", color: COLORS.textPrimary }}>
              Masuk Akun
            </Text>
            <Text style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>
              Sync bookmark & progress bacaan
            </Text>
            <View
              style={{
                marginTop: 6,
                alignSelf: "flex-start",
                backgroundColor: COLORS.accentLight,
                borderRadius: 4,
                paddingHorizontal: 8,
                paddingVertical: 2,
              }}
            >
              <Text style={{ fontSize: 9, color: COLORS.accent, fontWeight: "700", letterSpacing: 0.5 }}>
                COMING SOON
              </Text>
            </View>
          </View>

          {/* Tombol Masuk */}
          <View
            style={{
              backgroundColor: COLORS.accent,
              borderRadius: 10,
              paddingHorizontal: 16,
              paddingVertical: 10,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Ionicons name="log-in-outline" size={16} color={COLORS.background} style={{ marginRight: 6 }} />
            <Text style={{ color: COLORS.background, fontWeight: "700", fontSize: 13 }}>Masuk</Text>
          </View>
        </TouchableOpacity>

        {/* ── Sections ── */}
        {sections.map((section) => (
          <View key={section.title} style={{ marginBottom: 20 }}>
            {!!section.title && (
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: "700",
                  color: COLORS.accent,
                  letterSpacing: 1,
                  marginLeft: 20,
                  marginBottom: 8,
                }}
              >
                {section.title}
              </Text>
            )}
            <SettingCard items={section.items} />
          </View>
        ))}

        {/* ── Footer ── */}
        <View style={{ alignItems: "center", marginTop: 16, marginBottom: 8 }}>
          <Text style={{ fontSize: 12, color: COLORS.textMuted }}>Quran Pesat v1.0.0</Text>
          <View style={{ flexDirection: "row", alignItems: "center", marginTop: 4 }}>
            <Text style={{ fontSize: 11, color: COLORS.textMuted }}>Made with </Text>
            <Ionicons name="heart" size={11} color="#D44F4F" />
            <Text style={{ fontSize: 11, color: COLORS.textMuted }}> for Muslims</Text>
          </View>
          <Text style={{ fontSize: 10, color: COLORS.textMuted, marginTop: 8 }}>
            © 2026 ITX Pro
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}