import { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ImageBackground,
  Image,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Href } from "expo-router";

const { width } = Dimensions.get("window");

// ===================== TYPES =====================
type MenuItem = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  route: Href;
};

type PrayerTime = {
  name: string;
  time: string;
  icon: keyof typeof Ionicons.glyphMap;
};

type DoaCard = {
  name: string;
  time: string;
  title: string;
  desc: string;
  aamiin: number;
};

// ===================== DATA =====================
const menuItems: MenuItem[] = [
  { icon: "book-outline", label: "Al-Quran", route: "/explore" },
  { icon: "chatbubble-outline", label: "Doa Harian", route: "/doa" },
  { icon: "heart-outline", label: "Dzikir Duha", route: "/dzikir" },
  { icon: "bookmarks-outline", label: "Hadits", route: "/hadits" },
  { icon: "compass-outline", label: "Arah Kiblat", route: "/kiblat" },
  { icon: "gift-outline", label: "Donasi", route: "/donasi" },
  { icon: "library-outline", label: "Asmaul Husna", route: "/asmaul-husna" },
  { icon: "grid-outline", label: "Lainnya", route: "/lainnya" },
];

const prayerTimes: PrayerTime[] = [
  { name: "Subuh", time: "04:43", icon: "sunny-outline" },
  { name: "Dzuhur", time: "12:09", icon: "sunny-outline" },
  { name: "Ashar", time: "15:12", icon: "partly-sunny-outline" },
  { name: "Maghrib", time: "18:15", icon: "moon-outline" },
  { name: "Isya", time: "19:24", icon: "moon-outline" },
];

const doaCards: DoaCard[] = [
  {
    name: "Ahmad Fauzi",
    time: "2 jam yang lalu",
    title: "Doa untuk Kesembuhan Ibu",
    desc: "Mohon doanya untuk kesembuhan ibu saya yang sedang sakit. Semoga Allah memberikan kesembuhan yang sem...",
    aamiin: 128,
  },
  {
    name: "Fatimah Zahro",
    time: "5 jam yang lalu",
    title: "Doa Kelancaran Ujian",
    desc: "Mohon doanya untuk kelancaran ujian nasional. Semoga kemudahan dan kelulusan...",
    aamiin: 89,
  },
  {
    name: "Budi Santoso",
    time: "8 jam yang lalu",
    title: "Doa Rezeki Halal",
    desc: "Mohon doanya agar diberikan rezeki yang halal dan berkah untuk keluarga kami...",
    aamiin: 214,
  },
  {
    name: "Siti Rahayu",
    time: "10 jam yang lalu",
    title: "Doa Perlindungan Keluarga",
    desc: "Semoga Allah senantiasa melindungi keluarga kami dari segala mara bahaya...",
    aamiin: 176,
  },
];

// ===================== WARNA DARK MODE =====================
const DARK_COLORS = {
  background: "#0A0F1A",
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
  menuBg: "#1E2A3A",
  overlay: "rgba(10, 15, 26, 0.7)",
  shadow: "#000000",
};

// ===================== UTIL =====================
const pad = (n: number) => String(n).padStart(2, "0");

// ===================== KOMPONEN =====================
export default function BerandaScreen() {
  const router = useRouter();
  const [time, setTime] = useState<Date>(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const hh = pad(time.getHours());
  const mm = pad(time.getMinutes());

  const nowSec =
    time.getHours() * 3600 + time.getMinutes() * 60 + time.getSeconds();

  const subuhSec = 4 * 3600 + 43 * 60;

  let diff = subuhSec - nowSec;
  if (diff < 0) diff += 86400;

  const cdH = pad(Math.floor(diff / 3600));
  const cdM = pad(Math.floor((diff % 3600) / 60));
  const cdS = pad(diff % 60);

  return (
    <View style={{ flex: 1, backgroundColor: DARK_COLORS.background }}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* =============== HEADER =============== */}
        <View>
          <ImageBackground
            source={require("../../assets/images/element.png")}
            style={{
              width: "100%",
              paddingTop: 80,
              paddingBottom: 40,
              borderBottomLeftRadius: 20,
              borderBottomRightRadius: 20,
              overflow: "hidden",
            }}
            imageStyle={{ resizeMode: "cover" }}
          >
            {/* Overlay lebih gelap untuk dark mode */}
            <View
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: DARK_COLORS.overlay,
              }}
            />

            {/* Header atas dengan tanggal dan notifikasi */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-start",
                paddingHorizontal: 20,
              }}
            >
              <View>
                <Text
                  style={{
                    color: DARK_COLORS.white,
                    fontSize: 15,
                    fontWeight: "700",
                  }}
                >
                  12 Ramadan 1447 H
                </Text>

                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginTop: 3,
                  }}
                >
                  <Ionicons name="location-outline" size={11} color={DARK_COLORS.textSecondary} />
                  <Text
                    style={{
                      color: DARK_COLORS.textSecondary,
                      fontSize: 12,
                      marginLeft: 4,
                    }}
                  >
                    Bogor, Indonesia
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={() => router.push("/notifikasi")}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: DARK_COLORS.accentLight,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Ionicons
                  name="notifications-outline"
                  size={17}
                  color={DARK_COLORS.accent}
                />
              </TouchableOpacity>
            </View>

            {/* Jam digital besar */}
            <View
              style={{
                alignItems: "center",
                marginTop: 30,
                marginBottom: 6,
              }}
            >
              <Text
                style={{
                  color: DARK_COLORS.white,
                  fontSize: 64,
                  fontWeight: "800",
                  letterSpacing: -2,
                  lineHeight: 72,
                }}
              >
                {hh}.{mm}
              </Text>

              <Text
                style={{
                  color: DARK_COLORS.textSecondary,
                  fontSize: 13,
                  marginTop: 2,
                }}
              >
                Subuh dalam{"   "}
                <Text style={{ color: DARK_COLORS.accent, fontWeight: "600" }}>
                  {cdH}:{cdM}:{cdS}
                </Text>
              </Text>
            </View>

            {/* Jadwal sholat */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginTop: 30,
                paddingHorizontal: 25,
              }}
            >
              {prayerTimes.map(({ name, time: t, icon }) => (
                <View key={name} style={{ alignItems: "center" }}>
                  <Text
                    style={{
                      color: DARK_COLORS.textSecondary,
                      fontSize: 11,
                      marginBottom: 5,
                    }}
                  >
                    {name}
                  </Text>

                  <Ionicons name={icon} size={18} color={DARK_COLORS.accent} />

                  <Text
                    style={{
                      color: DARK_COLORS.white,
                      fontSize: 12,
                      fontWeight: "600",
                      marginTop: 5,
                    }}
                  >
                    {t}
                  </Text>
                </View>
              ))}
            </View>
          </ImageBackground>
        </View>

        {/* =============== SEARCH BAR =============== */}
        <TouchableOpacity 
          style={{ paddingHorizontal: 16, paddingTop: 8 }}
        >
          <View
            style={{
              backgroundColor: DARK_COLORS.card,
              borderRadius: 50,
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 14,
              paddingVertical: 12,
              borderWidth: 1,
              borderColor: DARK_COLORS.border,
            }}
          >
            <Ionicons name="search-outline" size={16} color={DARK_COLORS.textMuted} />
            <Text style={{ color: DARK_COLORS.textMuted, fontSize: 14, marginLeft: 10 }}>
              Cari surat, doa, artikel, hadits ...
            </Text>
          </View>
        </TouchableOpacity>

        {/* =============== MENU GRID =============== */}
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            paddingHorizontal: 12,
            paddingTop: 18,
            justifyContent: "space-between",
          }}
        >
          {menuItems.map(({ icon, label, route }) => (
            <TouchableOpacity
              key={label}
              onPress={() => router.push(route)}
              style={{ width: "23%", alignItems: "center", marginBottom: 14 }}
            >
              <View
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 28,
                  backgroundColor: DARK_COLORS.menuBg,
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 6,
                  borderWidth: 1,
                  borderColor: DARK_COLORS.border,
                }}
              >
                <Ionicons name={icon} size={22} color={DARK_COLORS.accent} />
              </View>

              <Text
                style={{
                  fontSize: 11,
                  color: DARK_COLORS.textSecondary,
                  textAlign: "center",
                }}
              >
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* =============== CARD RAMADAN =============== */}
        <View style={{ paddingHorizontal: 16, paddingTop: 2 }}>
          <View
            style={{
              backgroundColor: DARK_COLORS.surfaceLight,
              borderRadius: 18,
              padding: 18,
              flexDirection: "row",
              alignItems: "center",
              borderWidth: 1,
              borderColor: DARK_COLORS.border,
            }}
          >
            <Text style={{ fontSize: 34, marginRight: 14 }}>🌙</Text>
            <View>
              <Text style={{ color: DARK_COLORS.white, fontWeight: "700", fontSize: 16 }}>
                Ramadhan Mubarak!
              </Text>
              <Text style={{ color: DARK_COLORS.textSecondary, fontSize: 13, marginTop: 3 }}>
                Selamat menjalankan ibadah puasa
              </Text>
            </View>
          </View>
        </View>

        {/* =============== SECTION DOA =============== */}
        <View style={{ paddingTop: 20 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingHorizontal: 16,
              marginBottom: 12,
            }}
          >
            <Text
              style={{ fontWeight: "700", fontSize: 15, color: DARK_COLORS.white }}
            >
              Aminkan doa saudaramu
            </Text>
            <TouchableOpacity>
              <Text style={{ color: DARK_COLORS.accent, fontSize: 13 }}>Buat doa +</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16 }}
          >
            {doaCards.map((card, i) => (
              <TouchableOpacity
                key={i}
                style={{
                  width: 210,
                  backgroundColor: DARK_COLORS.card,
                  borderRadius: 16,
                  padding: 14,
                  marginRight: 12,
                  borderWidth: 1,
                  borderColor: DARK_COLORS.border,
                }}
              >
                {/* Avatar + nama */}
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginBottom: 10,
                  }}
                >
                  <View
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 17,
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: 8,
                      overflow: "hidden",
                      backgroundColor: DARK_COLORS.accentLight,
                    }}
                  >
                    <Text style={{ fontSize: 16, color: DARK_COLORS.accent }}>
                      {card.name.charAt(0)}
                    </Text>
                  </View>
                  <View>
                    <Text
                      style={{
                        fontWeight: "700",
                        fontSize: 12,
                        color: DARK_COLORS.white,
                      }}
                    >
                      {card.name}
                    </Text>
                    <Text style={{ fontSize: 10, color: DARK_COLORS.textMuted }}>
                      {card.time}
                    </Text>
                  </View>
                </View>

                {/* Judul dan deskripsi doa */}
                <Text
                  style={{
                    fontWeight: "700",
                    fontSize: 13,
                    color: DARK_COLORS.white,
                    marginBottom: 6,
                  }}
                >
                  {card.title}
                </Text>
                <Text
                  style={{
                    fontSize: 11,
                    color: DARK_COLORS.textSecondary,
                    lineHeight: 17,
                    marginBottom: 10,
                  }}
                >
                  {card.desc}
                </Text>

                {/* Aamiin dan share */}
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Ionicons name="heart" size={13} color={DARK_COLORS.accent} />
                    <Text
                      style={{
                        fontSize: 12,
                        color: DARK_COLORS.accent,
                        fontWeight: "600",
                        marginLeft: 4,
                      }}
                    >
                      Aamiin ({card.aamiin})
                    </Text>
                  </View>
                  <Ionicons name="share-outline" size={14} color={DARK_COLORS.textMuted} />
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* =============== FOOTER NOTE =============== */}
        <View
          style={{
            paddingHorizontal: 20,
            paddingTop: 24,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 11,
              color: DARK_COLORS.textMuted,
              textAlign: "center",
              lineHeight: 18,
              marginBottom: 50,
            }}
          >
            Semua operasional aplikasi ini di develop dengan individu{"\n"}
            bukan kelompok atau organisasi masyarakat
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}