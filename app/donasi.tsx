import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  TextInput,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

// ===================== TYPE DEFINITIONS =====================
type LeaderboardItem = {
  id: number;
  name: string;
  amount: string;
};

// ===================== WARNA GELAP =====================
const DARK_COLORS = {
  background: "#0D1B2A",
  surface: "#151E2C",
  surfaceLight: "#1E2A3A",
  card: "#1A2535",
  cardLight: "#253141",
  white: "#FFFFFF",
  textPrimary: "#FFFFFF",
  textSecondary: "#B0B8C5",
  textMuted: "#6B7A8F",
  accent: "#D4AF5F",
  accentLight: "rgba(212, 175, 95, 0.15)",
  border: "rgba(212, 175, 95, 0.1)",
  progressBg: "#2A3A4A",
  success: "#4CAF50",
  warning: "#FFC107",
  danger: "#F44336",
};

// ===================== DATA DUMMY =====================
const leaderboardData: LeaderboardItem[] = [
  { id: 1, name: "budi siergar", amount: "Rp5.000" },
  { id: 2, name: "Ahmad Fauzi", amount: "Rp20.000" },
  { id: 3, name: "Siti Aminah", amount: "Rp15.000" },
  { id: 4, name: "Muhammad Rizki", amount: "Rp10.000" },
  { id: 5, name: "Fatimah Azzahra", amount: "Rp7.500" },
];

export default function DukunganScreen() {
  const router = useRouter();
  const [selectedNominal, setSelectedNominal] = useState<string | null>(null);
  const [customNominal, setCustomNominal] = useState("");

  const targetAmount = 50000000;
  const currentAmount = 5000;
  const progressPercentage = (currentAmount / targetAmount) * 100;

  const nominalOptions = ["Rp5.000", "Rp10.000", "Rp20.000", "Rp50.000", "Rp100.000"];

  const handleSelectNominal = (nominal: string) => {
    setSelectedNominal(nominal);
    setCustomNominal("");
  };

  const handleCustomNominal = (text: string) => {
    setCustomNominal(text);
    setSelectedNominal(null);
  };

  const handleBukaSaweria = () => {
    Alert.alert("Info", "Ini adalah dummy QR code. Nanti akan diarahkan ke halaman Saweria yang sebenarnya.");
  };

  const handleSupport = () => {
    const amount = selectedNominal || (customNominal ? `Rp${customNominal}` : "");
    if (!amount) {
      Alert.alert("Peringatan", "Silakan pilih nominal dukungan terlebih dahulu");
      return;
    }
    Alert.alert("Terima Kasih!", `Anda akan mendukung dengan nominal ${amount}\n\nIni adalah dummy, nanti akan diarahkan ke pembayaran.`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: DARK_COLORS.background }}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingHorizontal: 16,
          paddingTop: 50,
          paddingBottom: 16,
          backgroundColor: DARK_COLORS.surface,
          borderBottomWidth: 1,
          borderBottomColor: DARK_COLORS.border,
        }}
      >
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 16 }}>
          <Ionicons name="arrow-back" size={24} color={DARK_COLORS.white} />
        </TouchableOpacity>
        <Text style={{ fontSize: 20, fontWeight: "700", color: DARK_COLORS.white }}>
          Dukung Developer
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 30 }}>

        {/* ── Milestone ── */}
        <View style={{ padding: 20 }}>
          <Text style={{ fontSize: 18, fontWeight: "700", color: DARK_COLORS.white, marginBottom: 8 }}>
            Milestone Dukungan
          </Text>
          <Text style={{ fontSize: 14, color: DARK_COLORS.textSecondary, marginBottom: 16, lineHeight: 20 }}>
            Quran Pesat adalah aplikasi gratis tanpa iklan yang dibuat dengan penuh cinta
          </Text>
          <Text style={{ fontSize: 14, color: DARK_COLORS.textMuted, marginBottom: 8 }}>
            Bayar server dan akomodasi
          </Text>
          <View style={{ marginBottom: 8 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 6 }}>
              <Text style={{ color: DARK_COLORS.accent, fontWeight: "600", fontSize: 14 }}>
                Rp{currentAmount.toLocaleString()}
              </Text>
              <Text style={{ color: DARK_COLORS.textMuted, fontSize: 14 }}>
                Rp{targetAmount.toLocaleString()}
              </Text>
            </View>
            <View style={{ height: 8, backgroundColor: DARK_COLORS.progressBg, borderRadius: 4, overflow: "hidden" }}>
              <View
                style={{
                  width: `${progressPercentage}%`,
                  height: "100%",
                  backgroundColor: DARK_COLORS.accent,
                  borderRadius: 4,
                }}
              />
            </View>
            <Text style={{ color: DARK_COLORS.textMuted, fontSize: 12, marginTop: 4 }}>
              {progressPercentage.toFixed(1)}% terkumpul
            </Text>
          </View>
        </View>

        {/* ── QR Saweria ── */}
        <View
          style={{
            backgroundColor: DARK_COLORS.card,
            marginHorizontal: 20,
            borderRadius: 16,
            padding: 20,
            borderWidth: 1,
            borderColor: DARK_COLORS.border,
            marginBottom: 20,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "700", color: DARK_COLORS.white, marginBottom: 12 }}>
            DUKUNGAN VIA SAWERIA
          </Text>
          <Text style={{ fontSize: 14, color: DARK_COLORS.textSecondary, marginBottom: 16, lineHeight: 20 }}>
            Scan QR atau buka Saweria
          </Text>
          <Text style={{ fontSize: 13, color: DARK_COLORS.textMuted, marginBottom: 20 }}>
            Semua dukungan akan masuk langsung ke halaman Saweria.
          </Text>
          <View style={{ alignItems: "center", marginBottom: 20 }}>
            <View
              style={{
                width: 200,
                height: 200,
                backgroundColor: DARK_COLORS.white,
                borderRadius: 16,
                padding: 10,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Image
                source={require("../assets/images/sawer.png")}
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 8,
                }}
                resizeMode="contain"
              />
            </View>
            <Text style={{ color: DARK_COLORS.textMuted, fontSize: 12, marginTop: 10 }}>
              Scan QR Code di atas
            </Text>
          </View>
        </View>

        {/* ── Catatan ── */}
        <View
          style={{
            backgroundColor: DARK_COLORS.accentLight,
            marginHorizontal: 20,
            borderRadius: 12,
            padding: 16,
            borderWidth: 1,
            borderColor: DARK_COLORS.border,
            marginBottom: 20,
          }}
        >
          <Text style={{ fontSize: 16, fontWeight: "600", color: DARK_COLORS.accent, marginBottom: 8 }}>
            Catatan Development & Transparansi
          </Text>
          <Text style={{ color: DARK_COLORS.textSecondary, fontSize: 13, lineHeight: 20, marginBottom: 4 }}>
            1. Ini dukungan untuk developer, bukan penggalangan donasi lembaga.
          </Text>
          <Text style={{ color: DARK_COLORS.textSecondary, fontSize: 13, lineHeight: 20 }}>
            2. Penyaluran ke pihak lain sepenuhnya keputusan pribadi developer.
          </Text>
        </View>

        {/* ── Leaderboard ── */}
        <View style={{ paddingHorizontal: 20 }}>
          <Text style={{ fontSize: 18, fontWeight: "700", color: DARK_COLORS.white, marginBottom: 12 }}>
            Leaderboard Dukungan
          </Text>
          <Text style={{ fontSize: 14, color: DARK_COLORS.textSecondary, marginBottom: 16 }}>
            Terima kasih untuk para pendukung teratas.
          </Text>

          <View
            style={{
              backgroundColor: DARK_COLORS.card,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: DARK_COLORS.border,
              overflow: "hidden",
            }}
          >
            {leaderboardData.map((item, index) => (
              <View
                key={item.id}
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingVertical: 14,
                  paddingHorizontal: 16,
                  borderBottomWidth: index < leaderboardData.length - 1 ? 1 : 0,
                  borderBottomColor: DARK_COLORS.border,
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Text
                    style={{
                      width: 30,
                      color: index === 0 ? DARK_COLORS.accent : DARK_COLORS.textMuted,
                      fontWeight: index === 0 ? "700" : "400",
                      fontSize: 16,
                    }}
                  >
                    {index + 1}.
                  </Text>
                  <View
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 18,
                      backgroundColor: DARK_COLORS.accentLight,
                      justifyContent: "center",
                      alignItems: "center",
                      marginRight: 12,
                    }}
                  >
                    <Text style={{ color: DARK_COLORS.accent, fontSize: 16, fontWeight: "600" }}>
                      {item.name.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                  <Text style={{ color: DARK_COLORS.white, fontSize: 14 }}>{item.name}</Text>
                </View>
                <Text
                  style={{
                    color: index === 0 ? DARK_COLORS.accent : DARK_COLORS.textSecondary,
                    fontWeight: index === 0 ? "700" : "400",
                    fontSize: 14,
                  }}
                >
                  {item.amount}
                </Text>
              </View>
            ))}
          </View>

          <TouchableOpacity
            onPress={() => Alert.alert("Info", "Ini adalah dummy leaderboard")}
            style={{ alignItems: "center", marginTop: 12 }}
          >
            <Text style={{ color: DARK_COLORS.accent, fontSize: 14 }}>Lihat semua pendukung →</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}