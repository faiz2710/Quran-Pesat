import { useState, ComponentProps } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  Linking,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
type IconName = ComponentProps<typeof Ionicons>["name"];
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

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
};

// ===================== DATA PRIVASI =====================
const privacySections: { id: string; title: string; icon: IconName; content: string[] }[] = [
  {
    id: "pendahuluan",
    title: "Pendahuluan",
    icon: "information-circle-outline",
    content: [
      "Kebijakan Privasi ini menjelaskan bagaimana Quran Pesat (\"kami\", \"kita\", atau \"aplikasi\") mengumpulkan, menggunakan, dan mengungkapkan informasi pribadi Anda saat Anda menggunakan aplikasi mobile Quran Pesat.",
      "Dengan menggunakan aplikasi ini, Anda menyetujui pengumpulan dan penggunaan informasi sesuai dengan kebijakan ini.",
    ],
  },
  {
    id: "pengumpulan",
    title: "Informasi yang Kami Kumpulkan",
    icon: "cloud-upload-outline",
    content: [
      "• Informasi Akun: Jika Anda membuat akun, kami mengumpulkan nama, alamat email, dan foto profil.",
      "• Preferensi Pengguna: Pengaturan tampilan, bookmark surat, progress bacaan, dan doa favorit.",
      "• Data Penggunaan: Interaksi dengan fitur aplikasi, durasi sesi, dan halaman yang dikunjungi.",
      "• Informasi Perangkat: Model perangkat, versi OS, dan pengaturan notifikasi.",
      "• Lokasi: Untuk menentukan waktu sholat yang akurat (hanya dengan izin Anda).",
    ],
  },
  {
    id: "penggunaan",
    title: "Bagaimana Kami Menggunakan Informasi",
    icon: "analytics-outline",
    content: [
      "• Menyediakan dan memelihara layanan aplikasi",
      "• Menyinkronkan bookmark dan progress bacaan antar perangkat",
      "• Mengirim notifikasi waktu sholat dan konten islami",
      "• Meningkatkan pengalaman pengguna dan mengembangkan fitur baru",
      "• Merespon pertanyaan dan dukungan pelanggan",
      "• Menganalisis penggunaan aplikasi untuk optimasi performa",
    ],
  },
  {
    id: "penyimpanan",
    title: "Penyimpanan Data",
    icon: "server-outline",
    content: [
      "Data Anda disimpan secara aman di server kami. Kami menggunakan enkripsi untuk melindungi informasi sensitif.",
      "Data bookmark dan progress bacaan disimpan secara lokal di perangkat Anda dan dapat disinkronkan ke cloud jika Anda login.",
    ],
  },
  {
    id: "berbagi",
    title: "Berbagi Informasi",
    icon: "share-social-outline",
    content: [
      "Kami tidak menjual, menukar, atau menyewakan informasi pribadi Anda kepada pihak lain.",
      "Kami dapat membagikan informasi anonim dan agregat untuk analisis dan peningkatan layanan.",
      "Kami dapat mengungkapkan informasi jika diwajibkan oleh hukum atau untuk melindungi hak dan keamanan kami.",
    ],
  },
  {
    id: "keamanan",
    title: "Keamanan Data",
    icon: "shield-checkmark-outline",
    content: [
      "Kami mengambil langkah-langkah keamanan yang wajar untuk melindungi informasi Anda dari akses tidak sah, perubahan, pengungkapan, atau penghancuran.",
      "Namun, tidak ada metode transmisi melalui internet atau penyimpanan elektronik yang 100% aman.",
    ],
  },
  {
    id: "hak",
    title: "Hak Anda",
    icon: "person-outline",
    content: [
      "• Mengakses dan memperbarui informasi pribadi Anda",
      "• Menghapus akun dan data Anda",
      "• Menonaktifkan notifikasi kapan saja",
      "• Menarik izin lokasi melalui pengaturan perangkat",
      "• Meminta salinan data Anda",
    ],
  },
  {
    id: "anak",
    title: "Privasi Anak-Anak",
    icon: "heart-outline",
    content: [
      "Aplikasi kami tidak ditujukan untuk anak di bawah 13 tahun. Kami tidak dengan sengaja mengumpulkan informasi pribadi dari anak di bawah 13 tahun.",
    ],
  },
  {
    id: "perubahan",
    title: "Perubahan Kebijakan",
    icon: "refresh-outline",
    content: [
      "Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Kami akan memberi tahu Anda tentang perubahan dengan memposting kebijakan baru di halaman ini dan memperbarui tanggal 'Terakhir diperbarui'.",
    ],
  },
  {
    id: "kontak",
    title: "Hubungi Kami",
    icon: "mail-outline",
    content: [
      "Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini, silakan hubungi kami:",
      "Email: privacy@quranpesat.com",
      "WhatsApp: +62 812-3456-7890",
      "Alamat: Jakarta, Indonesia",
    ],
  },
];

// ===================== MAIN SCREEN =====================
export default function PrivasiScreen() {
  const router = useRouter();
  const [lastUpdated] = useState("1 Maret 2026");

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kebijakan Privasi</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroIcon}>
            <Ionicons name="shield-checkmark" size={40} color={COLORS.accent} />
          </View>
          <Text style={styles.heroTitle}>Privasi Anda Penting</Text>
          <Text style={styles.heroSubtitle}>
            Kami berkomitmen melindungi data pribadi Anda
          </Text>
          <View style={styles.lastUpdated}>
            <Ionicons name="time-outline" size={14} color={COLORS.textMuted} />
            <Text style={styles.lastUpdatedText}>Terakhir diperbarui: {lastUpdated}</Text>
          </View>
        </View>

        {/* Quick Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Ringkasan Singkat</Text>
          <View style={styles.summaryItem}>
            <Ionicons name="checkmark-circle" size={16} color={COLORS.accent} />
            <Text style={styles.summaryText}>Kami tidak menjual data Anda</Text>
          </View>
          <View style={styles.summaryItem}>
            <Ionicons name="checkmark-circle" size={16} color={COLORS.accent} />
            <Text style={styles.summaryText}>Data hanya untuk pengalaman lebih baik</Text>
          </View>
          <View style={styles.summaryItem}>
            <Ionicons name="checkmark-circle" size={16} color={COLORS.accent} />
            <Text style={styles.summaryText}>Anda bisa hapus akun kapan saja</Text>
          </View>
        </View>

        {/* Privacy Sections */}
        <View style={styles.sectionsContainer}>
          {privacySections.map((section) => (
            <View key={section.id} style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionIcon}>
                  <Ionicons name={section.icon} size={20} color={COLORS.accent} />
                </View>
                <Text style={styles.sectionTitle}>{section.title}</Text>
              </View>
              <View style={styles.sectionContent}>
                {section.content.map((text, index) => (
                  <Text key={index} style={styles.sectionText}>
                    {text}
                  </Text>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Consent Card */}
        <View style={styles.consentCard}>
          <Ionicons name="hand-left-outline" size={32} color={COLORS.accent} />
          <Text style={styles.consentTitle}>Dengan menggunakan aplikasi ini</Text>
          <Text style={styles.consentText}>
            Anda menyetujui pengumpulan dan penggunaan informasi sesuai dengan kebijakan privasi ini.
          </Text>
        </View>

        {/* Contact Options */}
        <View style={styles.contactSection}>
          <Text style={styles.contactTitle}>Ada pertanyaan seputar privasi?</Text>
          
          <TouchableOpacity 
            style={styles.contactButton}
            onPress={() => Linking.openURL("mailto:privacy@quranpesat.com")}
          >
            <Ionicons name="mail-outline" size={18} color={COLORS.accent} />
            <Text style={styles.contactButtonText}>privacy@quranpesat.com</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Quran Pesat. Hak Cipta Dilindungi.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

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
    paddingBottom: 30,
  },
  heroCard: {
    alignItems: "center",
    backgroundColor: COLORS.card,
    margin: 16,
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  heroIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.accentLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.white,
    textAlign: "center",
  },
  heroSubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginTop: 4,
  },
  lastUpdated: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    gap: 6,
  },
  lastUpdatedText: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  summaryCard: {
    backgroundColor: COLORS.accentLight,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.white,
    marginBottom: 12,
  },
  summaryItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 8,
  },
  summaryText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  sectionsContainer: {
    paddingHorizontal: 16,
    gap: 12,
  },
  sectionCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 10,
  },
  sectionIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.accentLight,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.white,
    flex: 1,
  },
  sectionContent: {
    gap: 8,
  },
  sectionText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  consentCard: {
    backgroundColor: COLORS.card,
    margin: 16,
    padding: 24,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.accent,
    borderStyle: "dashed",
  },
  consentTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.white,
    marginTop: 12,
    marginBottom: 8,
  },
  consentText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 20,
  },
  contactSection: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  contactTitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginBottom: 12,
  },
  contactButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.accentLight,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  contactButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.accent,
  },
  footer: {
    alignItems: "center",
    paddingVertical: 16,
  },
  footerText: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
});