import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  Platform,
  TextInput,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// ===================== TYPES =====================
type ZakatType = "fitrah" | "mal";

// ===================== KOMPONEN =====================
export default function ZakatCalculatorScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  // State untuk tipe zakat
  const [activeTab, setActiveTab] = useState<ZakatType>("fitrah");
  
  // State untuk input zakat fitrah
  const [fitrahData, setFitrahData] = useState({
    familyMembers: "4",
    guests: "0",
    babies: "1",
    pricePerKg: "45000", // Harga beras per kg
  });
  
  // State untuk input zakat mal
  const [malData, setMalData] = useState({
    gold: "0", // Emas dalam gram
    silver: "0", // Perak dalam gram
    cash: "0", // Uang tunai
    business: "0", // Aset usaha
    receivables: "0", // Piutang
    debts: "0", // Hutang
  });
  
  // State untuk hasil
  const [result, setResult] = useState<{
    total: number;
    details: string[];
  } | null>(null);

  // Handler update input
  const updateFitrahData = (field: string, value: string) => {
    setFitrahData(prev => ({ ...prev, [field]: value }));
    setResult(null);
  };
  
  const updateMalData = (field: string, value: string) => {
    setMalData(prev => ({ ...prev, [field]: value }));
    setResult(null);
  };

  // Format angka dengan pemisah ribuan
  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  // Parse input ke number
  const parseNumber = (value: string) => {
    const parsed = parseInt(value.replace(/[^0-9]/g, "")) || 0;
    return parsed;
  };

  // Hitung zakat fitrah
  const calculateZakatFitrah = () => {
    const family = parseNumber(fitrahData.familyMembers);
    const guests = parseNumber(fitrahData.guests);
    const babies = parseNumber(fitrahData.babies);
    const price = parseNumber(fitrahData.pricePerKg);
    
    const totalPeople = family + guests + babies;
    const totalKg = totalPeople * 2.5; // 2.5 kg per orang
    const totalRupiah = totalKg * price;
    
    const details = [
      `👥 Anggota keluarga: ${family} orang`,
      `🍽️  Tamu/mudik: ${guests} orang`,
      `👶 Bayi dalam kandungan: ${babies} (dihitung)`,
      `📊 Total jiwa: ${totalPeople} orang`,
      `🍚 Beras per orang: 2.5 kg`,
      `💰 Harga beras/kg: Rp ${formatNumber(price)}`,
      `───────────────`,
      `📦 Total beras: ${totalKg} kg`,
      `💵 Total zakat: Rp ${formatNumber(totalRupiah)}`,
    ];
    
    setResult({
      total: totalRupiah,
      details,
    });
  };

  // Hitung zakat mal
  const calculateZakatMal = () => {
    const gold = parseNumber(malData.gold);
    const silver = parseNumber(malData.silver);
    const cash = parseNumber(malData.cash);
    const business = parseNumber(malData.business);
    const receivables = parseNumber(malData.receivables);
    const debts = parseNumber(malData.debts);
    
    // Asumsi harga (bisa disesuaikan)
    const goldPrice = 1000000; // Rp 1jt per gram (contoh)
    const silverPrice = 13000; // Rp 13rb per gram (contoh)
    
    // Hitung total harta
    const goldValue = gold * goldPrice;
    const silverValue = silver * silverPrice;
    const totalWealth = goldValue + silverValue + cash + business + receivables - debts;
    
    // Nisab: 85 gram emas
    const nisab = 85 * goldPrice;
    
    // Hitung zakat (2.5% jika mencapai nisab)
    const isEligible = totalWealth >= nisab;
    const zakatAmount = isEligible ? totalWealth * 0.025 : 0;
    
    const details = [
      `🥇 Emas: ${gold} gr × Rp ${formatNumber(goldPrice)} = Rp ${formatNumber(goldValue)}`,
      `🥈 Perak: ${silver} gr × Rp ${formatNumber(silverPrice)} = Rp ${formatNumber(silverValue)}`,
      `💵 Uang tunai: Rp ${formatNumber(cash)}`,
      `🏪 Aset usaha: Rp ${formatNumber(business)}`,
      `📝 Piutang: Rp ${formatNumber(receivables)}`,
      `📉 Hutang: Rp ${formatNumber(debts)}`,
      `───────────────`,
      `💰 Total harta: Rp ${formatNumber(totalWealth)}`,
      `⚖️  Nisab (85 gr emas): Rp ${formatNumber(nisab)}`,
      isEligible 
        ? `✅ Sudah mencapai nisab` 
        : `❌ Belum mencapai nisab`,
      `───────────────`,
      isEligible
        ? `📊 Zakat (2.5%): Rp ${formatNumber(zakatAmount)}`
        : `📊 Zakat: Tidak wajib`,
    ];
    
    setResult({
      total: zakatAmount,
      details,
    });
  };

  // Handle hitung
  const handleCalculate = () => {
    if (activeTab === "fitrah") {
      calculateZakatFitrah();
    } else {
      calculateZakatMal();
    }
  };

  // Handle reset
  const handleReset = () => {
    if (activeTab === "fitrah") {
      setFitrahData({
        familyMembers: "4",
        guests: "0",
        babies: "1",
        pricePerKg: "45000",
      });
    } else {
      setMalData({
        gold: "0",
        silver: "0",
        cash: "0",
        business: "0",
        receivables: "0",
        debts: "0",
      });
    }
    setResult(null);
  };

  // Info tooltip
  const showInfo = (type: string) => {
    if (type === "fitrah") {
      Alert.alert(
        "Tentang Zakat Fitrah",
        "Zakat Fitrah adalah zakat yang wajib dikeluarkan setiap jiwa Muslim pada bulan Ramadan. Besarannya adalah 2,5 kg beras atau makanan pokok per orang.",
        [{ text: "Mengerti" }]
      );
    } else {
      Alert.alert(
        "Tentang Zakat Mal",
        "Zakat Mal adalah zakat harta yang wajib dikeluarkan jika telah mencapai nisab dan haul. Besarannya 2,5% dari total harta yang dimiliki selama setahun.",
        [{ text: "Mengerti" }]
      );
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0F1A" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kalkulator Zakat</Text>
        <TouchableOpacity onPress={handleReset} style={styles.resetButton}>
          <Ionicons name="refresh-outline" size={22} color="#D4AF5F" />
        </TouchableOpacity>
      </View>

      {/* Tab Selector */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "fitrah" && styles.tabActive]}
          onPress={() => setActiveTab("fitrah")}
        >
          <Ionicons 
            name="moon" 
            size={18} 
            color={activeTab === "fitrah" ? "#0A0F1A" : "#B0B8C5"} 
          />
          <Text style={[
            styles.tabText,
            activeTab === "fitrah" && styles.tabTextActive
          ]}>
            Zakat Fitrah
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeTab === "mal" && styles.tabActive]}
          onPress={() => setActiveTab("mal")}
        >
          <Ionicons 
            name="wallet" 
            size={18} 
            color={activeTab === "mal" ? "#0A0F1A" : "#B0B8C5"} 
          />
          <Text style={[
            styles.tabText,
            activeTab === "mal" && styles.tabTextActive
          ]}>
            Zakat Mal
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Info Card */}
        <TouchableOpacity 
          style={styles.infoCard}
          onPress={() => showInfo(activeTab)}
        >
          <Ionicons name="information-circle-outline" size={20} color="#D4AF5F" />
          <Text style={styles.infoText}>
            {activeTab === "fitrah" 
              ? "Zakat Fitrah: 2,5 kg beras/orang • Wajib sebelum Idul Fitri"
              : "Zakat Mal: 2,5% • Nisab 85 gr emas • Haul 1 tahun"}
          </Text>
        </TouchableOpacity>

        {/* Form Zakat Fitrah */}
        {activeTab === "fitrah" && (
          <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>👥 Jumlah Anggota Keluarga</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  value={fitrahData.familyMembers}
                  onChangeText={(text) => updateFitrahData("familyMembers", text)}
                  keyboardType="numeric"
                  placeholder="Contoh: 4"
                  placeholderTextColor="#6B7A8F"
                />
                <Text style={styles.inputSuffix}>orang</Text>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>🍽️  Tamu / Keluarga Mudik</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  value={fitrahData.guests}
                  onChangeText={(text) => updateFitrahData("guests", text)}
                  keyboardType="numeric"
                  placeholder="Contoh: 2"
                  placeholderTextColor="#6B7A8F"
                />
                <Text style={styles.inputSuffix}>orang</Text>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>👶 Bayi dalam Kandungan</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  value={fitrahData.babies}
                  onChangeText={(text) => updateFitrahData("babies", text)}
                  keyboardType="numeric"
                  placeholder="Contoh: 1"
                  placeholderTextColor="#6B7A8F"
                />
                <Text style={styles.inputSuffix}>bayi</Text>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>💰 Harga Beras per kg</Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputPrefix}>Rp</Text>
                <TextInput
                  style={[styles.input, { paddingLeft: 40 }]}
                  value={fitrahData.pricePerKg}
                  onChangeText={(text) => updateFitrahData("pricePerKg", text)}
                  keyboardType="numeric"
                  placeholder="Contoh: 45000"
                  placeholderTextColor="#6B7A8F"
                />
              </View>
            </View>
          </View>
        )}

        {/* Form Zakat Mal */}
        {activeTab === "mal" && (
          <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>🥇 Emas</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  value={malData.gold}
                  onChangeText={(text) => updateMalData("gold", text)}
                  keyboardType="numeric"
                  placeholder="Contoh: 100"
                  placeholderTextColor="#6B7A8F"
                />
                <Text style={styles.inputSuffix}>gram</Text>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>🥈 Perak</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  value={malData.silver}
                  onChangeText={(text) => updateMalData("silver", text)}
                  keyboardType="numeric"
                  placeholder="Contoh: 500"
                  placeholderTextColor="#6B7A8F"
                />
                <Text style={styles.inputSuffix}>gram</Text>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>💵 Uang Tunai</Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputPrefix}>Rp</Text>
                <TextInput
                  style={[styles.input, { paddingLeft: 40 }]}
                  value={malData.cash}
                  onChangeText={(text) => updateMalData("cash", text)}
                  keyboardType="numeric"
                  placeholder="Contoh: 5000000"
                  placeholderTextColor="#6B7A8F"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>🏪 Aset Usaha</Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputPrefix}>Rp</Text>
                <TextInput
                  style={[styles.input, { paddingLeft: 40 }]}
                  value={malData.business}
                  onChangeText={(text) => updateMalData("business", text)}
                  keyboardType="numeric"
                  placeholder="Contoh: 10000000"
                  placeholderTextColor="#6B7A8F"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>📝 Piutang</Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputPrefix}>Rp</Text>
                <TextInput
                  style={[styles.input, { paddingLeft: 40 }]}
                  value={malData.receivables}
                  onChangeText={(text) => updateMalData("receivables", text)}
                  keyboardType="numeric"
                  placeholder="Contoh: 2000000"
                  placeholderTextColor="#6B7A8F"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>📉 Hutang</Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputPrefix}>Rp</Text>
                <TextInput
                  style={[styles.input, { paddingLeft: 40 }]}
                  value={malData.debts}
                  onChangeText={(text) => updateMalData("debts", text)}
                  keyboardType="numeric"
                  placeholder="Contoh: 1000000"
                  placeholderTextColor="#6B7A8F"
                />
              </View>
            </View>

            <View style={styles.noteContainer}>
              <Ionicons name="alert-circle-outline" size={14} color="#D4AF5F" />
              <Text style={styles.noteText}>
                Harga emas: Rp 1.000.000/gr | Perak: Rp 13.000/gr (contoh)
              </Text>
            </View>
          </View>
        )}

        {/* Tombol Hitung */}
        <TouchableOpacity style={styles.calculateButton} onPress={handleCalculate}>
          <Ionicons name="calculator-outline" size={20} color="#0A0F1A" />
          <Text style={styles.calculateText}>Hitung Zakat</Text>
        </TouchableOpacity>

        {/* Hasil Perhitungan */}
        {result && (
          <View style={styles.resultContainer}>
            <View style={styles.resultHeader}>
              <Ionicons name="checkmark-circle" size={24} color="#D4AF5F" />
              <Text style={styles.resultTitle}>Hasil Perhitungan</Text>
            </View>
            
            <View style={styles.resultDetails}>
              {result.details.map((detail, index) => (
                <Text key={index} style={[
                  styles.resultText,
                  detail.includes("────────") && styles.resultSeparator,
                  detail.includes("Total") && styles.resultTotal,
                  detail.includes("zakat") && styles.resultHighlight,
                ]}>
                  {detail}
                </Text>
              ))}
            </View>

            {result.total > 0 && (
              <View style={styles.totalCard}>
                <Text style={styles.totalLabel}>Total Zakat:</Text>
                <Text style={styles.totalValue}>Rp {formatNumber(result.total)}</Text>
                <Text style={styles.totalNote}>
                  {activeTab === "fitrah" 
                    ? "Bayar sebelum Idul Fitri"
                    : "Bayar setelah haul (1 tahun)"}
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Ionicons name="heart-outline" size={14} color="#6B7A8F" />
          <Text style={styles.footerText}>Niatkan karena Allah SWT</Text>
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
  },
  resetButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  tabContainer: {
    flexDirection: "row",
    margin: 16,
    backgroundColor: "#1A2535",
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 8,
    gap: 6,
  },
  tabActive: {
    backgroundColor: "#D4AF5F",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#B0B8C5",
  },
  tabTextActive: {
    color: "#0A0F1A",
    fontWeight: "600",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(212, 175, 95, 0.1)",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: "rgba(212, 175, 95, 0.2)",
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: "#B0B8C5",
    lineHeight: 18,
  },
  formContainer: {
    backgroundColor: "#1A2535",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(212, 175, 95, 0.1)",
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 6,
  },
  inputWrapper: {
    position: "relative",
    justifyContent: "center",
  },
  input: {
    backgroundColor: "#0F1A24",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "rgba(212, 175, 95, 0.1)",
  },
  inputPrefix: {
    position: "absolute",
    left: 16,
    color: "#B0B8C5",
    fontSize: 15,
    zIndex: 1,
  },
  inputSuffix: {
    position: "absolute",
    right: 16,
    color: "#B0B8C5",
    fontSize: 14,
  },
  noteContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(212, 175, 95, 0.05)",
    borderRadius: 8,
    padding: 10,
    gap: 6,
  },
  noteText: {
    fontSize: 11,
    color: "#6B7A8F",
    flex: 1,
  },
  calculateButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#D4AF5F",
    borderRadius: 12,
    paddingVertical: 16,
    marginTop: 20,
    marginBottom: 16,
    gap: 8,
  },
  calculateText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0A0F1A",
  },
  resultContainer: {
    backgroundColor: "#1A2535",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#D4AF5F",
  },
  resultHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  resultDetails: {
    backgroundColor: "#0F1A24",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  resultText: {
    fontSize: 13,
    color: "#B0B8C5",
    lineHeight: 22,
  },
  resultSeparator: {
    color: "#D4AF5F",
    textAlign: "center",
  },
  resultTotal: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  resultHighlight: {
    color: "#D4AF5F",
    fontWeight: "600",
  },
  totalCard: {
    backgroundColor: "rgba(212, 175, 95, 0.1)",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 13,
    color: "#B0B8C5",
    marginBottom: 4,
  },
  totalValue: {
    fontSize: 24,
    fontWeight: "800",
    color: "#D4AF5F",
    marginBottom: 4,
  },
  totalNote: {
    fontSize: 11,
    color: "#6B7A8F",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24,
    gap: 6,
  },
  footerText: {
    fontSize: 11,
    color: "#6B7A8F",
    fontStyle: "italic",
  },
});