import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  Switch,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

// ===================== TYPES =====================
interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  icon: keyof typeof Ionicons.glyphMap;
  type: "sholat" | "ayat" | "tadarus" | "default";
  read?: boolean;
}

// ===================== DATA NOTIFIKASI =====================
const notifications: NotificationItem[] = [
  {
    id: "1",
    title: "Waktu Dzuhur",
    message: "Waktu sholat Dzuhur telah tiba. Jangan lupa untuk menunaikan sholat.",
    time: "12:05",
    icon: "sunny-outline",
    type: "sholat",
    read: false,
  },
  {
    id: "2",
    title: "Ayat Hari Ini",
    message: '"Dan bersabarlah, sesungguhnya Allah beserta orang-orang yang sabar." - QS. Al-Anfal: 46',
    time: "06:00",
    icon: "book-outline",
    type: "ayat",
    read: false,
  },
  {
    id: "3",
    title: "Waktu Subuh",
    message: "Waktu sholat Subuh telah tiba. Bangun dan raih keberkahan pagi.",
    time: "04:30",
    icon: "partly-sunny-outline",
    type: "sholat",
    read: true,
  },
  {
    id: "4",
    title: "Pengingat Tadarus",
    message: "Sudahkah kamu membaca Al-Quran hari ini? Yuk lanjutkan bacaanmu.",
    time: "20:00",
    icon: "book-outline",
    type: "tadarus",
    read: true,
  },
  {
    id: "5",
    title: "Waktu Maghrib",
    message: "Waktu sholat Maghrib telah tiba. Segera tunaikan sholat.",
    time: "17:55",
    icon: "cloudy-night-outline",
    type: "sholat",
    read: true,
  },
];

// ===================== SETTINGS =====================
interface SettingItem {
  id: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  enabled: boolean;
}

// ===================== WARNA GELAP =====================
const DARK_COLORS = {
  background: "#0A0F1A",
  surface: "#151E2C",
  surfaceLight: "#1E2A3A",
  card: "#1A2535",
  cardLight: "#253141",
  text: "#FFFFFF",
  textSecondary: "#B0B8C5",
  textMuted: "#6B7A8F",
  accent: "#D4AF5F",
  accentLight: "rgba(212, 175, 95, 0.15)",
  border: "rgba(212, 175, 95, 0.1)",
  unread: "#2A3A4A",
  success: "#4CAF50",
  warning: "#FFC107",
  danger: "#F44336",
};

// ===================== KOMPONEN UTAMA =====================
export default function NotifikasiScreen() {
  const router = useRouter();
  const [settings, setSettings] = useState<SettingItem[]>([
    { id: "sholat", label: "Waktu Sholat", icon: "time-outline", enabled: true },
    { id: "ayat", label: "Ayat Harian", icon: "book-outline", enabled: true },
    { id: "tadarus", label: "Pengingat Tadarus", icon: "notifications-outline", enabled: false },
  ]);

  const [notifList, setNotifList] = useState(notifications);
  const [activeTab, setActiveTab] = useState<"semua" | "belum dibaca">("semua");

  const toggleSetting = (id: string) => {
    setSettings(prev =>
      prev.map(setting =>
        setting.id === id ? { ...setting, enabled: !setting.enabled } : setting
      )
    );
  };

  const markAsRead = (id: string) => {
    setNotifList(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifList(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifList(prev => prev.filter(notif => notif.id !== id));
  };

  const filteredNotifications = notifList.filter(notif =>
    activeTab === "semua" ? true : !notif.read
  );

  const unreadCount = notifList.filter(n => !n.read).length;

  const getIconBackground = (type: string) => {
    switch (type) {
      case "sholat": return DARK_COLORS.accentLight;
      case "ayat": return "rgba(76, 175, 80, 0.15)";
      case "tadarus": return "rgba(33, 150, 243, 0.15)";
      default: return DARK_COLORS.accentLight;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case "sholat": return DARK_COLORS.accent;
      case "ayat": return "#4CAF50";
      case "tadarus": return "#2196F3";
      default: return DARK_COLORS.accent;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={DARK_COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={DARK_COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifikasi</Text>
        <TouchableOpacity onPress={markAllAsRead} style={styles.markAllButton}>
          <Ionicons name="checkmark-done-outline" size={22} color={DARK_COLORS.accent} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Pengaturan Notifikasi */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pengaturan Notifikasi</Text>
          <View style={styles.settingsCard}>
            {settings.map((setting) => (
              <View key={setting.id} style={styles.settingItem}>
                <View style={styles.settingLeft}>
                  <View style={[styles.settingIcon, { backgroundColor: DARK_COLORS.accentLight }]}>
                    <Ionicons name={setting.icon} size={18} color={DARK_COLORS.accent} />
                  </View>
                  <Text style={styles.settingLabel}>{setting.label}</Text>
                </View>
                <Switch
                  value={setting.enabled}
                  onValueChange={() => toggleSetting(setting.id)}
                  trackColor={{ false: DARK_COLORS.border, true: DARK_COLORS.accent }}
                  thumbColor={DARK_COLORS.text}
                  ios_backgroundColor={DARK_COLORS.border}
                />
              </View>
            ))}
          </View>
        </View>

        {/* Tab Filter */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "semua" && styles.tabActive]}
            onPress={() => setActiveTab("semua")}
          >
            <Text style={[styles.tabText, activeTab === "semua" && styles.tabTextActive]}>
              Semua
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === "belum dibaca" && styles.tabActive]}
            onPress={() => setActiveTab("belum dibaca")}
          >
            <Text style={[styles.tabText, activeTab === "belum dibaca" && styles.tabTextActive]}>
              Belum Dibaca
            </Text>
            {unreadCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{unreadCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Daftar Notifikasi */}
        <View style={styles.notificationsSection}>
          <View style={styles.notificationsHeader}>
            <Text style={styles.notificationsTitle}>Notifikasi Terbaru</Text>
            {unreadCount > 0 && (
              <TouchableOpacity onPress={markAllAsRead}>
                <Text style={styles.markReadText}>Tandai semua dibaca</Text>
              </TouchableOpacity>
            )}
          </View>

          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notif) => (
              <TouchableOpacity
                key={notif.id}
                style={[styles.notificationCard, !notif.read && styles.notificationUnread]}
                onPress={() => markAsRead(notif.id)}
                activeOpacity={0.7}
              >
                {/* Icon */}
                <View style={[styles.notificationIcon, { backgroundColor: getIconBackground(notif.type) }]}>
                  <Ionicons name={notif.icon} size={22} color={getIconColor(notif.type)} />
                </View>

                {/* Content */}
                <View style={styles.notificationContent}>
                  <View style={styles.notificationHeader}>
                    <Text style={styles.notificationTitle}>{notif.title}</Text>
                    <Text style={styles.notificationTime}>{notif.time}</Text>
                  </View>
                  <Text style={styles.notificationMessage} numberOfLines={2}>
                    {notif.message}
                  </Text>
                </View>

                {/* Delete Button */}
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => deleteNotification(notif.id)}
                >
                  <Ionicons name="close-outline" size={18} color={DARK_COLORS.textMuted} />
                </TouchableOpacity>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Ionicons name="notifications-off-outline" size={48} color={DARK_COLORS.textMuted} />
              <Text style={styles.emptyText}>Tidak ada notifikasi</Text>
            </View>
          )}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Aplikasi Al-Qur'an Mobile</Text>
        </View>
      </ScrollView>
    </View>
  );
}

// ===================== STYLES =====================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DARK_COLORS.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
    backgroundColor: DARK_COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: DARK_COLORS.border,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: DARK_COLORS.text,
  },
  markAllButton: {
    padding: 4,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  section: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: DARK_COLORS.accent,
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  settingsCard: {
    backgroundColor: DARK_COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: DARK_COLORS.border,
    overflow: "hidden",
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: DARK_COLORS.border,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  settingLabel: {
    fontSize: 14,
    color: DARK_COLORS.text,
    fontWeight: "500",
  },
  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingTop: 24,
    gap: 12,
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: DARK_COLORS.card,
    gap: 6,
  },
  tabActive: {
    backgroundColor: DARK_COLORS.accentLight,
    borderWidth: 1,
    borderColor: DARK_COLORS.accent,
  },
  tabText: {
    fontSize: 13,
    color: DARK_COLORS.textSecondary,
    fontWeight: "500",
  },
  tabTextActive: {
    color: DARK_COLORS.accent,
  },
  badge: {
    backgroundColor: DARK_COLORS.accent,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 20,
    alignItems: "center",
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: DARK_COLORS.background,
  },
  notificationsSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  notificationsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  notificationsTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: DARK_COLORS.text,
  },
  markReadText: {
    fontSize: 12,
    color: DARK_COLORS.accent,
    fontWeight: "500",
  },
  notificationCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: DARK_COLORS.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: DARK_COLORS.border,
  },
  notificationUnread: {
    backgroundColor: DARK_COLORS.unread,
    borderColor: DARK_COLORS.accent,
  },
  notificationIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  notificationContent: {
    flex: 1,
    gap: 4,
  },
  notificationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  notificationTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: DARK_COLORS.text,
  },
  notificationTime: {
    fontSize: 11,
    color: DARK_COLORS.textMuted,
  },
  notificationMessage: {
    fontSize: 12,
    color: DARK_COLORS.textSecondary,
    lineHeight: 18,
  },
  deleteButton: {
    padding: 4,
    marginLeft: 8,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    gap: 12,
  },
  emptyText: {
    fontSize: 14,
    color: DARK_COLORS.textMuted,
  },
  footer: {
    alignItems: "center",
    paddingTop: 32,
    paddingBottom: 16,
  },
  footerText: {
    fontSize: 11,
    color: DARK_COLORS.textMuted,
  },
});