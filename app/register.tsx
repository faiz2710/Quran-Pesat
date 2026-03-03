import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

interface FormErrors {
  nama?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export default function RegisterScreen() {
  const router = useRouter();

  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!nama.trim()) newErrors.nama = "Nama tidak boleh kosong";
    if (!email.trim()) newErrors.email = "Email tidak boleh kosong";
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Format email tidak valid";
    if (!password.trim()) newErrors.password = "Password tidak boleh kosong";
    else if (password.length < 6) newErrors.password = "Password minimal 6 karakter";
    if (!confirmPassword.trim()) newErrors.confirmPassword = "Konfirmasi password tidak boleh kosong";
    else if (password !== confirmPassword) newErrors.confirmPassword = "Password tidak cocok";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validate()) return;
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setLoading(false);
    router.replace("/(tabs)");
  };

  const clearError = (field: keyof FormErrors) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar barStyle="light-content" backgroundColor="#0D1B2A" />
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.arabicSmall}>أَهْلًا وَسَهْلًا</Text>
          <Text style={styles.title}>Buat Akun Baru</Text>
          <Text style={styles.subtitle}>Bergabunglah dan mulai perjalanan spiritualmu</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
          {/* Nama */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Nama Lengkap</Text>
            <TextInput
              style={[styles.input, errors.nama ? styles.inputError : null]}
              placeholder="Nama kamu"
              placeholderTextColor="rgba(240,234,214,0.25)"
              autoCapitalize="words"
              value={nama}
              onChangeText={(t) => { setNama(t); clearError("nama"); }}
            />
            {errors.nama ? <Text style={styles.errorText}>{errors.nama}</Text> : null}
          </View>

          {/* Email */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={[styles.input, errors.email ? styles.inputError : null]}
              placeholder="contoh@email.com"
              placeholderTextColor="rgba(240,234,214,0.25)"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={(t) => { setEmail(t); clearError("email"); }}
            />
            {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
          </View>

          {/* Password */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={[styles.input, errors.password ? styles.inputError : null]}
              placeholder="Minimal 6 karakter"
              placeholderTextColor="rgba(240,234,214,0.25)"
              secureTextEntry
              value={password}
              onChangeText={(t) => { setPassword(t); clearError("password"); }}
            />
            {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}
          </View>

          {/* Confirm Password */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Konfirmasi Password</Text>
            <TextInput
              style={[styles.input, errors.confirmPassword ? styles.inputError : null]}
              placeholder="Ulangi password"
              placeholderTextColor="rgba(240,234,214,0.25)"
              secureTextEntry
              value={confirmPassword}
              onChangeText={(t) => { setConfirmPassword(t); clearError("confirmPassword"); }}
            />
            {errors.confirmPassword ? <Text style={styles.errorText}>{errors.confirmPassword}</Text> : null}
          </View>

          {/* Button */}
          <Pressable
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleRegister}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? "Mendaftar..." : "Daftar Sekarang"}
            </Text>
          </Pressable>
        </View>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>atau</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Login link */}
        <Pressable onPress={() => router.push("/login")}>
          <Text style={styles.loginText}>
            Sudah punya akun?{" "}
            <Text style={styles.loginLink}>Masuk</Text>
          </Text>
        </Pressable>

        <Text style={styles.bottomDecor}>✦ ٱللَّٰهُ ✦</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: "#0D1B2A",
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 72,
    paddingBottom: 40,
    alignItems: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
    width: "100%",
  },
  arabicSmall: {
    fontFamily: "serif",
    fontSize: 16,
    color: "#D4AF5F",
    opacity: 0.8,
    marginBottom: 10,
    letterSpacing: 1,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#F0EAD6",
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(240,234,214,0.45)",
    textAlign: "center",
    lineHeight: 21,
  },
  card: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.12)",
    padding: 24,
    marginBottom: 24,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "rgba(240,234,214,0.6)",
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  input: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.2)",
    backgroundColor: "rgba(255,255,255,0.05)",
    paddingHorizontal: 16,
    fontSize: 15,
    color: "#F0EAD6",
  },
  inputError: {
    borderColor: "#E57373",
  },
  errorText: {
    fontSize: 12,
    color: "#E57373",
    marginTop: 5,
    marginLeft: 2,
  },
  button: {
    height: 54,
    borderRadius: 14,
    backgroundColor: "#D4AF5F",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    shadowColor: "#D4AF5F",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 10,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#0D1B2A",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 20,
    width: "100%",
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(212,175,95,0.15)",
  },
  dividerText: {
    color: "rgba(240,234,214,0.3)",
    fontSize: 13,
  },
  loginText: {
    color: "rgba(240,234,214,0.45)",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 40,
  },
  loginLink: {
    color: "#D4AF5F",
    fontWeight: "700",
  },
  bottomDecor: {
    color: "rgba(212,175,95,0.2)",
    fontSize: 14,
    letterSpacing: 4,
  },
});