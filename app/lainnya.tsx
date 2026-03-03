import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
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

interface MenuItem {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  route?: string;
  type?: "main" | "additional";
}

// ==============================================
// MAIN COMPONENT
// ==============================================

export default function LainnyaScreen() {
  const router = useRouter();

  // Menu Utama (Grid 2 kolom)
  const mainMenu: MenuItem[] = [
    { id: "quran", icon: "book-outline", title: "Al-Quran", type: "main" },
    { id: "doa", icon: "chatbubble-outline", title: "Doa Harian", type: "main" },
    { id: "dzikir", icon: "heart-outline", title: "Dzikir Dhuha", type: "main" },
    { id: "hadits", icon: "documents-outline", title: "Hadits", type: "main" },
    { id: "kiblat", icon: "compass-outline", title: "Arah Kiblat", type: "main" },
    { id: "donasi", icon: "cash-outline", title: "Donasi", type: "main" },
    { id: "asmaul", icon: "sparkles-outline", title: "Asmaul Husna", type: "main" },
  ];

  // Menu Tambahan (List)
  const additionalMenu: MenuItem[] = [
    { 
      id: "kalender", 
      icon: "calendar-outline", 
      title: "Kalender Hijriah", 
      subtitle: "Tanggal hijrah hari ini dan info singkat",
      type: "additional", 
      route: "/kalender"
    },
    { 
      id: "zakat", 
      icon: "calculator-outline", 
      title: "Zakat Calculator", 
      subtitle: "Hitung zakat mal dengan cepat",
      type: "additional", 
      route: "/zakat"
    },
    { 
      id: "kajian", 
      icon: "videocam-outline", 
      title: "Kajian Online", 
      subtitle: "Akses kajian dari berbagai sumber",
      type: "additional" 
    },
  ];

  const navigateToMenu = (item: MenuItem) => {
    if (item.route) {
      router.push(item.route as any);
    } else {
      // Default navigation based on id
      router.push(`/${item.id}` as any);
    }
  };

  const renderMainMenuItem = (item: MenuItem) => (
    <Pressable
      key={item.id}
      style={({ pressed }) => [
        styles.mainMenuItem,
        pressed && styles.mainMenuItemPressed,
      ]}
      onPress={() => navigateToMenu(item)}
    >
      <View style={styles.mainMenuIconContainer}>
        <Ionicons name={item.icon} size={28} color="#D4AF5F" />
      </View>
      <Text style={styles.mainMenuText}>{item.title}</Text>
    </Pressable>
  );

  const renderAdditionalMenuItem = (item: MenuItem) => (
    <Pressable
      key={item.id}
      style={({ pressed }) => [
        styles.additionalMenuItem,
        pressed && styles.additionalMenuItemPressed,
      ]}
      onPress={() => navigateToMenu(item)}
    >
      <View style={styles.additionalMenuIconContainer}>
        <Ionicons name={item.icon} size={24} color="#D4AF5F" />
      </View>
      <View style={styles.additionalMenuContent}>
        <Text style={styles.additionalMenuTitle}>{item.title}</Text>
        {item.subtitle && (
          <Text style={styles.additionalMenuSubtitle}>{item.subtitle}</Text>
        )}
      </View>
      <Ionicons name="chevron-forward" size={20} color="rgba(212,175,95,0.3)" />
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0D1B2A" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#F0EAD6" />
        </Pressable>
        <Text style={styles.headerTitle}>Lainnya</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Main Menu Grid */}
        <View style={styles.mainMenuGrid}>
          {mainMenu.map(renderMainMenuItem)}
        </View>

        {/* Additional Menu Section */}
        <View style={styles.additionalSection}>
          <Text style={styles.sectionTitle}>LAINNYA</Text>
          <View style={styles.additionalMenuList}>
            {additionalMenu.map(renderAdditionalMenuItem)}
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Aplikasi Al-Qur'an Mobile</Text>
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
    backgroundColor: "#0D1B2A", // Lebih gelap dari sebelumnya
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
    backgroundColor: "#0B1520", // Lebih gelap
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(212,175,95,0.1)",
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
    paddingBottom: 32,
  },

  // Main Menu Grid
  mainMenuGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 16,
    gap: 12,
  },
  mainMenuItem: {
    width: "47%", // 2 kolom dengan gap
    aspectRatio: 1.2,
    backgroundColor: "rgba(255,255,255,0.02)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.1)",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  mainMenuItemPressed: {
    backgroundColor: "rgba(212,175,95,0.05)",
    transform: [{ scale: 0.98 }],
  },
  mainMenuIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(212,175,95,0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.15)",
  },
  mainMenuText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#F0EAD6",
    textAlign: "center",
  },

  // Additional Section
  additionalSection: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "rgba(212,175,95,0.5)",
    letterSpacing: 1,
    marginBottom: 12,
    marginLeft: 4,
  },
  additionalMenuList: {
    gap: 8,
  },
  additionalMenuItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.02)",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.08)",
    padding: 14,
    gap: 14,
  },
  additionalMenuItemPressed: {
    backgroundColor: "rgba(212,175,95,0.05)",
    transform: [{ scale: 0.99 }],
  },
  additionalMenuIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "rgba(212,175,95,0.08)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.15)",
  },
  additionalMenuContent: {
    flex: 1,
    gap: 2,
  },
  additionalMenuTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#F0EAD6",
  },
  additionalMenuSubtitle: {
    fontSize: 12,
    color: "rgba(240,234,214,0.4)",
    lineHeight: 16,
  },

  // Footer
  footer: {
    alignItems: "center",
    paddingTop: 32,
    paddingBottom: 16,
  },
  footerText: {
    fontSize: 11,
    color: "rgba(240,234,214,0.2)",
  },
});