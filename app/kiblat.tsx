import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { WebView } from "react-native-webview";

export default function KiblatScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0B1520" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#F0EAD6" />
        </Pressable>
        <Text style={styles.headerTitle}>Arah Kiblat</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* WebView Container */}
      <View style={styles.webviewContainer}>
        <WebView
          source={{ uri: "https://qiblafinder.withgoogle.com/" }}
          style={styles.webview}
          onLoadStart={() => setLoading(true)}
          onLoadEnd={() => setLoading(false)}
          onError={() => {
            setError(true);
            setLoading(false);
          }}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          geolocationEnabled={true}
          mediaPlaybackRequiresUserAction={false}
          allowsInlineMediaPlayback={true}
          cameraCapture={true}
        />

        {/* Loading Indicator */}
        {loading && !error && (
          <View style={styles.overlay}>
            <ActivityIndicator size="large" color="#D4AF5F" />
            <Text style={styles.loadingText}>Memuat Qiblat Finder...</Text>
          </View>
        )}

        {/* Error State */}
        {error && (
          <View style={styles.overlay}>
            <Ionicons name="alert-circle-outline" size={48} color="rgba(212,175,95,0.5)" />
            <Text style={styles.errorText}>
              Gagal memuat Qibla Finder. Periksa koneksi internet Anda.
            </Text>
            <Pressable
              style={styles.retryButton}
              onPress={() => {
                setError(false);
                setLoading(true);
                // Reload WebView akan dipicu dengan mengubah key atau state
              }}
            >
              <Text style={styles.retryButtonText}>Coba Lagi</Text>
            </Pressable>
          </View>
        )}
      </View>

      {/* Informasi */}
      <View style={styles.footer}>
        <Ionicons name="information-circle-outline" size={16} color="rgba(212,175,95,0.5)" />
        <Text style={styles.footerText}>
          Arahkan kamera ke langit dan ikuti petunjuk di layar
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1520",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
    backgroundColor: "#0D1B2A",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#F0EAD6",
  },
  webviewContainer: {
    flex: 1,
    position: "relative",
  },
  webview: {
    flex: 1,
    backgroundColor: "#0B1520",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#0B1520",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    padding: 20,
  },
  loadingText: {
    color: "rgba(240,234,214,0.4)",
    fontSize: 14,
    marginTop: 8,
  },
  errorText: {
    color: "rgba(240,234,214,0.5)",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "rgba(212,175,95,0.15)",
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.3)",
    marginTop: 8,
  },
  retryButtonText: {
    color: "#D4AF5F",
    fontWeight: "600",
    fontSize: 14,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
    backgroundColor: "#0D1B2A",
    borderTopWidth: 1,
    borderTopColor: "rgba(212,175,95,0.1)",
  },
  footerText: {
    fontSize: 12,
    color: "rgba(240,234,214,0.4)",
    textAlign: "center",
  },
});