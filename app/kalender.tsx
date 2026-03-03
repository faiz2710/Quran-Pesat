import { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// ===================== TYPES =====================
type DayData = {
  day: number;
  hijri: number;
  isToday?: boolean;
  isSelected?: boolean;
  events?: string[];
};

type MonthData = {
  gregorian: string;
  hijri: string;
  days: DayData[];
};

// ===================== DATA DUMMY =====================
const hijriMonths = [
  "Muharram", "Safar", "Rabiul Awal", "Rabiul Akhir",
  "Jumadil Awal", "Jumadil Akhir", "Rajab", "Sya'ban",
  "Ramadan", "Syawal", "Dzulqa'dah", "Dzulhijjah"
];

// Generate dummy data untuk bulan Maret 2026 (Ramadan 1447)
const generateMonthData = (): MonthData => {
  const days: DayData[] = [];
  const startDay = 6; // Misal bulan mulai hari Sabtu (0 = Minggu, 1 = Senin, dst)
  
  // Total hari di bulan Maret = 31
  for (let i = 1; i <= 31; i++) {
    days.push({
      day: i,
      hijri: i + 10, // Dummy: tanggal Hijriah mulai dari 11
      isToday: i === 3, // Tanggal 3 Maret sebagai hari ini
      events: i === 17 ? ["Nuzulul Quran"] : i === 27 ? ["Malam Lailatul Qadar"] : undefined,
    });
  }
  
  return {
    gregorian: "Maret 2026",
    hijri: "Ramadan 1447 H",
    days,
  };
};

// Dummy events
const eventsData = [
  { date: 17, title: "Nuzulul Quran", desc: "17 Ramadan 1447 H" },
  { date: 21, title: "10 Malam Terakhir", desc: "Malam ganjil dimulai" },
  { date: 27, title: "Lailatul Qadar", desc: "Malam kemuliaan" },
];

// ===================== KOMPONEN KALENDER =====================
export default function KalenderScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedDate, setSelectedDate] = useState<number | null>(3); // 3 Maret sebagai default
  const [monthData, setMonthData] = useState<MonthData>(generateMonthData());
  const [currentMonth, setCurrentMonth] = useState(0); // 0 = Maret (Ramadan)
  
  const weekDays = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
  
  // Hitung hari kosong di awal bulan (untuk alignment)
  const startDayOfMonth = 6; // Sabtu
  const emptyDays = Array(startDayOfMonth).fill(null);
  
  const handlePrevMonth = () => {
    // Logika untuk bulan sebelumnya
    setCurrentMonth(prev => prev - 1);
    // Update monthData sesuai bulan
  };
  
  const handleNextMonth = () => {
    // Logika untuk bulan berikutnya
    setCurrentMonth(prev => prev + 1);
    // Update monthData sesuai bulan
  };
  
  const handleSelectDate = (day: number) => {
    setSelectedDate(day);
  };
  
  // Filter events untuk tanggal yang dipilih
  const selectedEvents = eventsData.filter(e => e.date === selectedDate);
  
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0F1A" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Kalender Hijriah</Text>
          <Text style={styles.headerSub}>1447 H / 2026 M</Text>
        </View>
        <TouchableOpacity style={styles.todayButton}>
          <Text style={styles.todayText}>Hari Ini</Text>
        </TouchableOpacity>
      </View>
      
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Card Info Puasa */}
        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Ionicons name="moon" size={24} color="#D4AF5F" />
          </View>
          <View style={styles.infoText}>
            <Text style={styles.infoTitle}>Ramadan 1447 H</Text>
            <Text style={styles.infoDesc}>Hari ke-3 • 3 Maret 2026</Text>
          </View>
          <View style={styles.infoBadge}>
            <Text style={styles.infoBadgeText}>Puasa</Text>
          </View>
        </View>
        
        {/* Navigation Bulan */}
        <View style={styles.monthNav}>
          <TouchableOpacity onPress={handlePrevMonth} style={styles.navButton}>
            <Ionicons name="chevron-back" size={22} color="#D4AF5F" />
          </TouchableOpacity>
          <View style={styles.monthTitle}>
            <Text style={styles.monthGregorian}>{monthData.gregorian}</Text>
            <Text style={styles.monthHijri}>{monthData.hijri}</Text>
          </View>
          <TouchableOpacity onPress={handleNextMonth} style={styles.navButton}>
            <Ionicons name="chevron-forward" size={22} color="#D4AF5F" />
          </TouchableOpacity>
        </View>
        
        {/* Week Days */}
        <View style={styles.weekDays}>
          {weekDays.map((day, index) => (
            <Text key={index} style={[
              styles.weekDayText,
              index === 5 && { color: "#D4AF5F" }, // Jumat
              index === 6 && { color: "#D4AF5F" }, // Sabtu
            ]}>
              {day}
            </Text>
          ))}
        </View>
        
        {/* Grid Kalender */}
        <View style={styles.calendarGrid}>
          {/* Empty days */}
          {emptyDays.map((_, index) => (
            <View key={`empty-${index}`} style={styles.dayCell} />
          ))}
          
          {/* Days */}
          {monthData.days.map((item) => {
            const isSelected = selectedDate === item.day;
            const isToday = item.isToday;
            const hasEvent = item.events && item.events.length > 0;
            
            return (
              <TouchableOpacity
                key={item.day}
                style={[
                  styles.dayCell,
                  isSelected && styles.dayCellSelected,
                  isToday && styles.dayCellToday,
                ]}
                onPress={() => handleSelectDate(item.day)}
              >
                <Text style={[
                  styles.dayNumber,
                  isSelected && styles.dayNumberSelected,
                  isToday && styles.dayNumberToday,
                ]}>
                  {item.day}
                </Text>
                <Text style={[
                  styles.hijriNumber,
                  isSelected && styles.hijriNumberSelected,
                ]}>
                  {item.hijri}
                </Text>
                {hasEvent && (
                  <View style={styles.eventDot} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
        
        {/* Event Details */}
        {selectedEvents.length > 0 ? (
          <View style={styles.eventsSection}>
            <Text style={styles.eventsTitle}>Events & Keistimewaan</Text>
            {selectedEvents.map((event, index) => (
              <View key={index} style={styles.eventCard}>
                <View style={styles.eventIcon}>
                  <Ionicons name="star" size={18} color="#D4AF5F" />
                </View>
                <View style={styles.eventContent}>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <Text style={styles.eventDesc}>{event.desc}</Text>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.eventsSection}>
            <Text style={styles.eventsTitle}>Tanggal {selectedDate} Maret 2026</Text>
            <View style={styles.noEventCard}>
              <Ionicons name="calendar-outline" size={24} color="rgba(212,175,95,0.3)" />
              <Text style={styles.noEventText}>Tidak ada event khusus</Text>
              <Text style={styles.noEventSub}>Puasa Ramadan seperti biasa</Text>
            </View>
          </View>
        )}
        
        {/* Catatan Penting */}
        <View style={styles.notesSection}>
          <Text style={styles.notesTitle}>📌 Catatan Penting</Text>
          <View style={styles.noteItem}>
            <View style={styles.noteDot} />
            <Text style={styles.noteText}>1 Ramadan 1447 H = 1 Maret 2026</Text>
          </View>
          <View style={styles.noteItem}>
            <View style={styles.noteDot} />
            <Text style={styles.noteText}>17 Ramadan: Nuzulul Quran</Text>
          </View>
          <View style={styles.noteItem}>
            <View style={styles.noteDot} />
            <Text style={styles.noteText}>10 malam terakhir dimulai 21 Ramadan</Text>
          </View>
          <View style={styles.noteItem}>
            <View style={styles.noteDot} />
            <Text style={styles.noteText}>1 Syawal 1447 H = 30 Maret 2026 (perkiraan)</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// ===================== STYLES =====================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0F1A",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#151E2C",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(212, 175, 95, 0.1)",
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
    color: "#FFFFFF",
    textAlign: "center",
  },
  headerSub: {
    fontSize: 12,
    color: "#B0B8C5",
    textAlign: "center",
  },
  todayButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "rgba(212, 175, 95, 0.15)",
    borderRadius: 16,
  },
  todayText: {
    color: "#D4AF5F",
    fontSize: 12,
    fontWeight: "600",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A2535",
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(212, 175, 95, 0.1)",
  },
  infoIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(212, 175, 95, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  infoText: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  infoDesc: {
    fontSize: 13,
    color: "#B0B8C5",
    marginTop: 2,
  },
  infoBadge: {
    backgroundColor: "#D4AF5F",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  infoBadgeText: {
    color: "#0A0F1A",
    fontSize: 11,
    fontWeight: "700",
  },
  monthNav: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  navButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1A2535",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(212, 175, 95, 0.1)",
  },
  monthTitle: {
    alignItems: "center",
  },
  monthGregorian: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  monthHijri: {
    fontSize: 13,
    color: "#D4AF5F",
    marginTop: 2,
  },
  weekDays: {
    flexDirection: "row",
    marginBottom: 10,
  },
  weekDayText: {
    flex: 1,
    textAlign: "center",
    fontSize: 12,
    fontWeight: "600",
    color: "#B0B8C5",
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    backgroundColor: "#1A2535",
    borderRadius: 20,
    padding: 8,
    borderWidth: 1,
    borderColor: "rgba(212, 175, 95, 0.1)",
  },
  dayCell: {
    width: "14.28%",
    aspectRatio: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    position: "relative",
  },
  dayCellSelected: {
    backgroundColor: "rgba(212, 175, 95, 0.15)",
  },
  dayCellToday: {
    borderWidth: 1,
    borderColor: "#D4AF5F",
  },
  dayNumber: {
    fontSize: 14,
    fontWeight: "500",
    color: "#FFFFFF",
  },
  dayNumberSelected: {
    color: "#D4AF5F",
    fontWeight: "700",
  },
  dayNumberToday: {
    color: "#D4AF5F",
    fontWeight: "700",
  },
  hijriNumber: {
    fontSize: 9,
    color: "#6B7A8F",
    marginTop: 2,
  },
  hijriNumberSelected: {
    color: "#D4AF5F",
  },
  eventDot: {
    position: "absolute",
    top: 4,
    right: 4,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#D4AF5F",
  },
  eventsSection: {
    marginTop: 24,
  },
  eventsTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  eventCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A2535",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "rgba(212, 175, 95, 0.1)",
  },
  eventIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(212, 175, 95, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  eventContent: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  eventDesc: {
    fontSize: 12,
    color: "#B0B8C5",
    marginTop: 2,
  },
  noEventCard: {
    backgroundColor: "#1A2535",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(212, 175, 95, 0.1)",
    borderStyle: "dashed",
  },
  noEventText: {
    fontSize: 14,
    color: "#B0B8C5",
    marginTop: 8,
  },
  noEventSub: {
    fontSize: 12,
    color: "#6B7A8F",
    marginTop: 4,
  },
  notesSection: {
    marginTop: 24,
    backgroundColor: "#1A2535",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(212, 175, 95, 0.1)",
  },
  notesTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#D4AF5F",
    marginBottom: 12,
  },
  noteItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  noteDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#D4AF5F",
    marginRight: 8,
  },
  noteText: {
    fontSize: 13,
    color: "#B0B8C5",
    flex: 1,
  },
});