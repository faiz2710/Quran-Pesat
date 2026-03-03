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

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};
    if (!email.trim()) newErrors.email = "Email tidak boleh kosong";
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Format email tidak valid";
    if (!password.trim()) newErrors.password = "Password tidak boleh kosong";
    else if (password.length < 6) newErrors.password = "Password minimal 6 karakter";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    // Simulasi network delay
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setLoading(false);
    router.replace("/(tabs)");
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
          <Text style={styles.arabicSmall}>ٱلسَّلَامُ عَلَيْكُمْ</Text>
          <Text style={styles.title}>Selamat Datang</Text>
          <Text style={styles.subtitle}>Masuk untuk melanjutkan perjalanan spiritualmu</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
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
              onChangeText={(t) => {
                setEmail(t);
                if (errors.email) setErrors((e) => ({ ...e, email: undefined }));
              }}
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
              onChangeText={(t) => {
                setPassword(t);
                if (errors.password) setErrors((e) => ({ ...e, password: undefined }));
              }}
            />
            {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}
          </View>

          {/* Forgot password */}
          <Pressable style={styles.forgotWrapper}>
            <Text style={styles.forgotText}>Lupa password?</Text>
          </Pressable>

          {/* Button */}
          <Pressable
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? "Memuat..." : "Masuk"}
            </Text>
          </Pressable>
        </View>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>atau</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Register link */}
        <Pressable
          style={styles.registerWrapper}
          onPress={() => router.push("/register")}
        >
          <Text style={styles.registerText}>
            Belum punya akun?{" "}
            <Text style={styles.registerLink}>Daftar Sekarang</Text>
          </Text>
        </Pressable>

        {/* Decorative */}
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

  // Header
  header: {
    alignItems: "center",
    marginBottom: 36,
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

  // Card
  card: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.12)",
    padding: 24,
    marginBottom: 24,
  },

  // Field
  fieldGroup: {
    marginBottom: 18,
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

  forgotWrapper: {
    alignSelf: "flex-end",
    marginBottom: 24,
    marginTop: -4,
  },
  forgotText: {
    color: "#D4AF5F",
    fontSize: 13,
    fontWeight: "500",
  },

  // Button
  button: {
    height: 54,
    borderRadius: 14,
    backgroundColor: "#D4AF5F",
    alignItems: "center",
    justifyContent: "center",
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

  // Divider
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

  // Register
  registerWrapper: {
    marginBottom: 40,
  },
  registerText: {
    color: "rgba(240,234,214,0.45)",
    fontSize: 14,
    textAlign: "center",
  },
  registerLink: {
    color: "#D4AF5F",
    fontWeight: "700",
  },

  bottomDecor: {
    color: "rgba(212,175,95,0.2)",
    fontSize: 14,
    letterSpacing: 4,
  },
});