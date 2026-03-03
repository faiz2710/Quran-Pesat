import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function getstartedScreen() {
  const router = useRouter();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const iconScale = useRef(new Animated.Value(0.6)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -12,
          duration: 2400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.parallel([
      Animated.spring(iconScale, {
        toValue: 1,
        friction: 6,
        tension: 70,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        delay: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        delay: 300,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handlePressIn = () => {
    Animated.spring(buttonScale, { toValue: 0.95, friction: 8, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(buttonScale, { toValue: 1, friction: 5, useNativeDriver: true }).start();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0D1B2A" />

      {/* Background decorations */}
      <View style={styles.bgCircleTopRight} />
      <View style={styles.bgCircleBottomLeft} />

      {/* Icon area */}
      <Animated.View
        style={[
          styles.iconWrapper,
          { transform: [{ scale: iconScale }, { translateY: floatAnim }] },
        ]}
      >
        <View style={styles.iconGlowRing} />
        <View style={styles.iconGlowRingOuter} />
        <View style={styles.crescent}>
          <View style={styles.crescentCut} />
        </View>
        <Text style={styles.starIcon}>✦</Text>
        <View style={[styles.dot, { top: 10, right: 30 }]} />
        <View style={[styles.dot, styles.dotSmall, { bottom: 18, left: 24 }]} />
      </Animated.View>

      {/* Content */}
      <Animated.View
        style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <Text style={styles.arabicText}>بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</Text>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerDot}>✦</Text>
          <View style={styles.dividerLine} />
        </View>

        <Text style={styles.title}>
          Al-Qur'an Digital{"\n"}
          <Text style={styles.titleGold}>dalam Genggaman</Text>
        </Text>

        <Text style={styles.description}>
          Baca, pahami, dan hayati setiap ayat suci kapan saja dan di mana
          saja. Lengkap dengan terjemahan, tafsir, doa, dan hadist pilihan.
        </Text>

        <View style={styles.pillsRow}>
          {["📖  114 Surah", "🤲  Doa & Dzikir", "🎧  Hadist"].map((label) => (
            <View key={label} style={styles.pill}>
              <Text style={styles.pillText}>{label}</Text>
            </View>
          ))}
        </View>
      </Animated.View>

      {/* CTA */}
      <Animated.View
        style={[
          styles.ctaWrapper,
          { opacity: fadeAnim, transform: [{ scale: buttonScale }] },
        ]}
      >
        <Pressable
          onPress={() => router.push("/login")}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Mulai Sekarang</Text>
          <Text style={styles.buttonArrow}>›</Text>
        </Pressable>

        <Text style={styles.footerText}>
          Sudah punya akun?{" "}
          <Text
            style={styles.footerLink}
            onPress={() => router.push("/login")}
          >
            Masuk
          </Text>
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D1B2A",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 72,
    paddingBottom: 52,
    paddingHorizontal: 28,
  },

  // Background
  bgCircleTopRight: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.1)",
    top: -90,
    right: -90,
  },
  bgCircleBottomLeft: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: "rgba(212,175,95,0.04)",
    bottom: -120,
    left: -120,
  },

  // Icon
  iconWrapper: {
    width: 160,
    height: 160,
    alignItems: "center",
    justifyContent: "center",
  },
  iconGlowRing: {
    position: "absolute",
    width: 144,
    height: 144,
    borderRadius: 72,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.2)",
    backgroundColor: "rgba(212,175,95,0.05)",
  },
  iconGlowRingOuter: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 0.5,
    borderColor: "rgba(212,175,95,0.1)",
  },
  crescent: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: "#D4AF5F",
    overflow: "hidden",
    shadowColor: "#D4AF5F",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 24,
    elevation: 16,
  },
  crescentCut: {
    position: "absolute",
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: "#0D1B2A",
    top: -10,
    left: 20,
  },
  starIcon: {
    position: "absolute",
    top: 28,
    right: 22,
    fontSize: 19,
    color: "#D4AF5F",
    textShadowColor: "rgba(212,175,95,0.9)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  dot: {
    position: "absolute",
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "rgba(212,175,95,0.5)",
  },
  dotSmall: {
    width: 3,
    height: 3,
  },

  // Content
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  arabicText: {
    fontFamily: "serif",
    fontSize: 19,
    color: "#D4AF5F",
    letterSpacing: 1.5,
    textAlign: "center",
    opacity: 0.85,
    marginBottom: 18,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 26,
    gap: 12,
  },
  dividerLine: {
    width: 56,
    height: 1,
    backgroundColor: "rgba(212,175,95,0.25)",
  },
  dividerDot: {
    color: "rgba(212,175,95,0.6)",
    fontSize: 10,
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#F0EAD6",
    textAlign: "center",
    lineHeight: 43,
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  titleGold: {
    color: "#D4AF5F",
  },
  description: {
    fontSize: 14.5,
    color: "rgba(240,234,214,0.5)",
    textAlign: "center",
    lineHeight: 23,
    marginTop: 14,
    letterSpacing: 0.2,
    paddingHorizontal: 6,
  },
  pillsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    marginTop: 28,
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "rgba(212,175,95,0.25)",
    backgroundColor: "rgba(212,175,95,0.07)",
  },
  pillText: {
    color: "rgba(240,234,214,0.7)",
    fontSize: 12,
    fontWeight: "500",
    letterSpacing: 0.3,
  },

  // CTA
  ctaWrapper: {
    width: "100%",
    alignItems: "center",
    gap: 18,
  },
  button: {
    width: "100%",
    height: 56,
    borderRadius: 16,
    backgroundColor: "#D4AF5F",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    shadowColor: "#D4AF5F",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 18,
    elevation: 12,
  },
  buttonText: {
    color: "#0D1B2A",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  buttonArrow: {
    color: "#0D1B2A",
    fontSize: 24,
    fontWeight: "700",
    lineHeight: 24,
    marginTop: 1,
  },
  footerText: {
    color: "rgba(240,234,214,0.35)",
    fontSize: 13.5,
  },
  footerLink: {
    color: "#D4AF5F",
    fontWeight: "600",
  },
});