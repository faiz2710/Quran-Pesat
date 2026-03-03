import { useState } from "react";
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

// ===================== TYPES =====================
type FAQItem = {
  id: string;
  question: string;
  answer: string;
  category: "umum" | "quran" | "akun" | "teknis";
};

type CategoryType = "semua" | "umum" | "quran" | "akun" | "teknis";

// ===================== DATA FAQ =====================
const faqData: FAQItem[] = [
  {
    id: "1",
    question: "Apa itu Quran Pesat?",
    answer: "Quran Pesat adalah aplikasi Al-Quran digital yang dirancang untuk memudahkan Muslim dalam membaca, mempelajari, dan mengamalkan Al-Quran. Dilengkapi dengan fitur terjemahan, tafsir, audio murottal, dan berbagai fitur islami lainnya.",
    category: "umum",
  },
  {
    id: "2",
    question: "Apakah aplikasi ini gratis?",
    answer: "Ya, Quran Pesat 100% gratis dan tanpa iklan! Aplikasi ini dikembangkan dengan niat ibadah untuk membantu sesama Muslim. Jika Anda ingin mendukung pengembangan, tersedia fitur donasi opsional.",
    category: "umum",
  },
  {
    id: "3",
    question: "Bagaimana cara mendownload surat untuk dibaca offline?",
    answer: "Untuk membaca offline, Anda dapat mengakses surat yang sudah pernah dibuka. Saat ini fitur download khusus masih dalam pengembangan. Ke depannya akan ada fitur untuk mendownload surat atau juz tertentu.",
    category: "quran",
  },
  {
    id: "4",
    question: "Apakah bisa mendengarkan audio murottal?",
    answer: "Ya, setiap surat dilengkapi dengan audio murottal dari berbagai qari terkenal seperti Sheikh Mishary Rashid Alafasy. Anda bisa memutar audio saat membaca surat.",
    category: "quran",
  },
  {
    id: "5",
    question: "Apakah perlu membuat akun untuk menggunakan aplikasi?",
    answer: "Tidak wajib. Anda bisa menggunakan semua fitur dasar tanpa login. Namun dengan login, Anda bisa menyinkronkan bookmark, progress bacaan, dan preferensi ke perangkat lain.",
    category: "akun",
  },
  {
    id: "6",
    question: "Bagaimana cara mereset progress bacaan?",
    answer: "Saat ini reset progress bisa dilakukan dengan menghapus data aplikasi di pengaturan HP. Fitur reset manual akan segera hadir di update berikutnya.",
    category: "akun",
  },
  {
    id: "7",
    question: "Mengapa notifikasi adzan tidak muncul?",
    answer: "Pastikan Anda sudah mengaktifkan notifikasi di pengaturan aplikasi dan pengaturan HP. Cek juga zona waktu dan lokasi Anda sudah benar. Jika masih bermasalah, coba restart aplikasi.",
    category: "teknis",
  },
  {
    id: "8",
    question: "Bagaimana cara melaporkan bug atau memberikan saran?",
    answer: "Anda bisa mengirim feedback melalui menu Pengaturan > Kirim Feedback, atau langsung email ke support@quranpesat.com. Tim kami akan merespon secepatnya.",
    category: "teknis",
  },
  {
    id: "9",
    question: "Apakah tersedia fitur doa harian?",
    answer: "Ya, tersedia! Anda bisa menemukan berbagai doa harian di menu 'Doa Harian' lengkap dengan arab, latin, dan artinya.",
    category: "umum",
  },
  {
    id: "10",
    question: "Bisakah menggunakan aplikasi ini tanpa koneksi internet?",
    answer: "Untuk membaca Al-Quran dan doa harian, Anda bisa mengaksesnya offline setelah data terload. Namun fitur audio murottal dan beberapa konten multimedia membutuhkan koneksi internet.",
    category: "teknis",
  },
];

// ===================== KOMPONEN FAQ ITEM =====================
function FAQAccordion({ item }: { item: FAQItem }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.faqItem}>
      <TouchableOpacity
        style={styles.faqQuestion}
        onPress={() => setExpanded(!expanded)}
        activeOpacity={0.7}
      >
        <Text style={styles.questionText}>{item.question}</Text>
        <Ionicons
          name={expanded ? "chevron-up-outline" : "chevron-down-outline"}
          size={20}
          color={COLORS.accent}
        />
      </TouchableOpacity>
      
      {expanded && (
        <View style={styles.faqAnswer}>
          <Text style={styles.answerText}>{item.answer}</Text>
        </View>
      )}
    </View>
  );
}

// ===================== MAIN SCREEN =====================
export default function FAQScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<CategoryType>("semua");
  const [searchQuery, setSearchQuery] = useState("");

  const categories: { id: CategoryType; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
    { id: "semua", label: "Semua", icon: "apps-outline" },
    { id: "umum", label: "Umum", icon: "information-circle-outline" },
    { id: "quran", label: "Al-Quran", icon: "book-outline" },
    { id: "akun", label: "Akun", icon: "person-outline" },
    { id: "teknis", label: "Teknis", icon: "hardware-chip-outline" },
  ];

  const filteredFAQs = faqData.filter((item) => {
    if (activeCategory !== "semua" && item.category !== activeCategory) return false;
    if (searchQuery) {
      return (
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return true;
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bantuan & FAQ</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={18} color={COLORS.textMuted} />
            <Text style={styles.searchPlaceholder}>Cari pertanyaan...</Text>
          </View>
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.categoryChip,
                activeCategory === cat.id && styles.categoryChipActive,
              ]}
              onPress={() => setActiveCategory(cat.id)}
            >
              <Ionicons
                name={cat.icon}
                size={16}
                color={activeCategory === cat.id ? COLORS.background : COLORS.textSecondary}
              />
              <Text
                style={[
                  styles.categoryText,
                  activeCategory === cat.id && styles.categoryTextActive,
                ]}
              >
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Ionicons name="chatbubble-ellipses-outline" size={24} color={COLORS.accent} />
          <View style={styles.infoCardText}>
            <Text style={styles.infoCardTitle}>Butuh bantuan lebih lanjut?</Text>
            <Text style={styles.infoCardDesc}>
              Hubungi tim support kami melalui email atau live chat
            </Text>
          </View>
        </View>

        {/* FAQ List */}
        <View style={styles.faqContainer}>
          <Text style={styles.faqTitle}>Pertanyaan Umum</Text>
          <Text style={styles.faqSubtitle}>
            {filteredFAQs.length} pertanyaan ditemukan
          </Text>

          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((item) => <FAQAccordion key={item.id} item={item} />)
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={48} color={COLORS.textMuted} />
              <Text style={styles.emptyStateText}>Tidak ada pertanyaan ditemukan</Text>
              <Text style={styles.emptyStateSubtext}>Coba kata kunci lain</Text>
            </View>
          )}
        </View>

        {/* Contact Options */}
        <View style={styles.contactSection}>
          <Text style={styles.contactTitle}>Hubungi Kami</Text>
          
          <TouchableOpacity 
            style={styles.contactCard}
            onPress={() => Linking.openURL("mailto:support@quranpesat.com")}
          >
            <View style={styles.contactIcon}>
              <Ionicons name="mail-outline" size={22} color={COLORS.accent} />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>Email Support</Text>
              <Text style={styles.contactValue}>support@quranpesat.com</Text>
            </View>
            <Ionicons name="open-outline" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.contactCard}
            onPress={() => Linking.openURL("https://wa.me/6281234567890")}
          >
            <View style={styles.contactIcon}>
              <Ionicons name="logo-whatsapp" size={22} color={COLORS.accent} />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>WhatsApp</Text>
              <Text style={styles.contactValue}>+62 812-3456-7890</Text>
            </View>
            <Ionicons name="open-outline" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.contactCard}
            onPress={() => Linking.openURL("https://instagram.com/quranpesat")}
          >
            <View style={styles.contactIcon}>
              <Ionicons name="logo-instagram" size={22} color={COLORS.accent} />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactLabel}>Instagram</Text>
              <Text style={styles.contactValue}>@quranpesat</Text>
            </View>
            <Ionicons name="open-outline" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Quran Pesat. All rights reserved.</Text>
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
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 8,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 14,
    color: COLORS.textMuted,
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: 8,
    gap: 6,
  },
  categoryChipActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  categoryText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  categoryTextActive: {
    color: COLORS.background,
    fontWeight: "600",
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.accentLight,
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 12,
  },
  infoCardText: {
    flex: 1,
  },
  infoCardTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.white,
  },
  infoCardDesc: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  faqContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  faqTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.white,
  },
  faqSubtitle: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
    marginBottom: 12,
  },
  faqItem: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
  },
  faqQuestion: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  questionText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.white,
    marginRight: 12,
  },
  faqAnswer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  answerText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 12,
  },
  emptyStateSubtext: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  contactSection: {
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.white,
    marginBottom: 12,
  },
  contactCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: COLORS.accentLight,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
  },
  contactValue: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.white,
    marginTop: 2,
  },
  footer: {
    alignItems: "center",
    paddingTop: 24,
    paddingBottom: 16,
  },
  footerText: {
    fontSize: 11,
    color: COLORS.textMuted,
  },
});