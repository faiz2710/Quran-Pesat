import { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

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
  userBubble: "#D4AF5F",
  aiBubble: "#1A2535",
  inputBg: "#1A2535",
  iconBg: "#1E2A3A",
};

// ── Konfigurasi API ───────────────────────────────────────

const SYSTEM_PROMPT = `Kamu adalah Asisten Islami AI yang fokus menjawab pertanyaan seputar Islam.
Kamu hanya menjawab pertanyaan yang berkaitan dengan:
- Al-Quran dan tafsirnya
- Hadits dan sunnah Nabi
- Fiqih dan hukum Islam
- Doa dan dzikir
- Sejarah Islam
- Akhlak dan ibadah

Jawab dalam Bahasa Indonesia yang sopan, jelas, dan sesuai dengan ajaran Islam yang benar.
Jika ditanya di luar topik Islam, tolak dengan sopan dan arahkan kembali ke topik Islam.`;

const CONTOH_PERTANYAAN = [
  "Apa amalan terbaik setelah shalat wajib?",
  "Jelaskan perbedaan zakat fitrah dan zakat maal",
  "Doa ketika merasa gelisah",
];

// ── Types ─────────────────────────────────────────────────
type Message = {
  role: "user" | "assistant";
  content: string;
};

// ── Bubble chat ───────────────────────────────────────────
function ChatBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  return (
    <View
      style={{
        marginBottom: 16,
        alignItems: isUser ? "flex-end" : "flex-start",
        paddingHorizontal: 16,
      }}
    >
      {/* Label AI */}
      {!isUser && (
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 6,
            marginLeft: 4,
          }}
        >
          <View
            style={{
              width: 24,
              height: 24,
              borderRadius: 8,
              backgroundColor: COLORS.accentLight,
              alignItems: "center",
              justifyContent: "center",
              marginRight: 8,
            }}
          >
            <Ionicons name="sparkles" size={14} color={COLORS.accent} />
          </View>
          <Text
            style={{ fontSize: 12, fontWeight: "600", color: COLORS.accent }}
          >
            Asisten AI
          </Text>
        </View>
      )}

      {/* Bubble */}
      <View
        style={{
          maxWidth: "85%",
          backgroundColor: isUser ? COLORS.userBubble : COLORS.aiBubble,
          borderRadius: 18,
          borderBottomRightRadius: isUser ? 6 : 18,
          borderBottomLeftRadius: isUser ? 18 : 6,
          padding: 14,
          borderWidth: isUser ? 0 : 1,
          borderColor: COLORS.border,
        }}
      >
        <Text
          style={{
            fontSize: 14,
            color: isUser ? COLORS.background : COLORS.textPrimary,
            lineHeight: 21,
          }}
        >
          {msg.content}
        </Text>
        <Text
          style={{
            fontSize: 9,
            color: isUser ? "rgba(10, 15, 26, 0.5)" : COLORS.textMuted,
            marginTop: 4,
            alignSelf: "flex-end",
          }}
        >
          {new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>
      </View>
    </View>
  );
}

// ── Main Screen ───────────────────────────────────────────
export default function ai() {
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Assalamualaikum! Saya siap bantu pertanyaan seputar Islam: Al-Quran, hadits, fiqih, doa, dan sejarah Islam.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Auto scroll ke bawah
  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(
        () => flatListRef.current?.scrollToEnd({ animated: true }),
        100,
      );
    }
  }, [messages]);

  // ── Kirim pesan ──────────────────────────────────────────
  async function handleSend(text?: string) {
    const userText = (text ?? input).trim();
    if (!userText || loading) return;

    const userMsg: Message = { role: "user", content: userText };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    const TOGETHER_API_KEY = process.env.EXPO_PUBLIC_TOGETHER_API_KEY!;
    const TOGETHER_MODEL = process.env.EXPO_PUBLIC_TOGETHER_MODEL!;
    try {
      const response = await fetch(
        "https://api.together.xyz/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${TOGETHER_API_KEY}`,
          },
          body: JSON.stringify({
            model: TOGETHER_MODEL,
            messages: [
              { role: "system", content: SYSTEM_PROMPT },
              ...newMessages.map((m) => ({ role: m.role, content: m.content })),
            ],
            max_tokens: 1024,
            temperature: 0.7,
          }),
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const aiText =
        data.choices?.[0]?.message?.content ??
        "Maaf, tidak ada respons dari AI.";

      setMessages((prev) => [...prev, { role: "assistant", content: aiText }]);
    } catch (e: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Maaf, terjadi kesalahan saat menghubungi AI. Coba lagi.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  // ── Hapus chat ───────────────────────────────────────────
  function handleClear() {
    Alert.alert("Hapus Chat", "Yakin ingin menghapus semua percakapan?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: () =>
          setMessages([
            {
              role: "assistant",
              content:
                "Assalamualaikum! Saya siap bantu pertanyaan seputar Islam: Al-Quran, hadits, fiqih, doa, dan sejarah Islam.",
            },
          ]),
      },
    ]);
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.background }}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        {/* ── Header ── */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 16,
            paddingTop: 8,
            paddingBottom: 12,
            borderBottomWidth: 1,
            borderBottomColor: COLORS.border,
            backgroundColor: COLORS.surface,
          }}
        >
          <TouchableOpacity
            onPress={() => router.push("/(tabs)")}
            style={{ marginRight: 12 }}
          >
            <Ionicons name="arrow-back" size={24} color={COLORS.white} />
          </TouchableOpacity>

          {/* Avatar AI */}
          <View
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              backgroundColor: COLORS.accentLight,
              alignItems: "center",
              justifyContent: "center",
              marginRight: 12,
            }}
          >
            <Ionicons name="sparkles" size={24} color={COLORS.accent} />
          </View>

          <View style={{ flex: 1 }}>
            <Text
              style={{ fontSize: 16, fontWeight: "800", color: COLORS.white }}
            >
              Asisten Islami AI
            </Text>
            <Text style={{ fontSize: 12, color: COLORS.textSecondary }}>
              Fokus tanya jawab seputar Islam
            </Text>
          </View>

          <TouchableOpacity
            onPress={handleClear}
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              backgroundColor: COLORS.accentLight,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons name="trash-outline" size={18} color={COLORS.accent} />
          </TouchableOpacity>
        </View>

        {/* ── Contoh pertanyaan (tampil hanya saat chat masih awal) ── */}
        {messages.length <= 1 && (
          <View
            style={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 8 }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 16,
              }}
            >
              <View
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: 2,
                  backgroundColor: COLORS.accent,
                  marginRight: 8,
                }}
              />
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: "600",
                  color: COLORS.accent,
                  letterSpacing: 0.5,
                }}
              >
                CONTOH PERTANYAAN
              </Text>
            </View>

            {CONTOH_PERTANYAAN.map((q, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => handleSend(q)}
                style={{
                  backgroundColor: COLORS.card,
                  borderRadius: 14,
                  paddingHorizontal: 16,
                  paddingVertical: 14,
                  marginBottom: 10,
                  borderWidth: 1,
                  borderColor: COLORS.border,
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <View
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: COLORS.accent,
                    marginRight: 12,
                  }}
                />
                <Text
                  style={{ fontSize: 14, color: COLORS.textSecondary, flex: 1 }}
                >
                  {q}
                </Text>
                <Ionicons
                  name="arrow-forward-outline"
                  size={16}
                  color={COLORS.textMuted}
                />
              </TouchableOpacity>
            ))}

            <View style={styles.infoCard}>
              <Ionicons
                name="information-circle-outline"
                size={16}
                color={COLORS.accent}
              />
              <Text style={styles.infoText}>
                Asisten ini hanya menjawab pertanyaan seputar Islam
              </Text>
            </View>
          </View>
        )}

        {/* ── Chat list ── */}
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(_, i) => String(i)}
          renderItem={({ item }) => <ChatBubble msg={item} />}
          contentContainerStyle={{ paddingTop: 16, paddingBottom: 8 }}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
        />

        {/* Loading indicator */}
        {loading && (
          <View
            style={{
              paddingHorizontal: 16,
              paddingBottom: 8,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 12,
                backgroundColor: COLORS.accentLight,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 8,
              }}
            >
              <Ionicons name="sparkles" size={18} color={COLORS.accent} />
            </View>
            <View
              style={{
                backgroundColor: COLORS.aiBubble,
                borderRadius: 16,
                padding: 12,
                borderWidth: 1,
                borderColor: COLORS.border,
              }}
            >
              <ActivityIndicator size="small" color={COLORS.accent} />
            </View>
          </View>
        )}

        {/* ── Input box ── */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderTopWidth: 1,
            borderTopColor: COLORS.border,
            backgroundColor: COLORS.surface,
            paddingBottom: Platform.OS === "ios" ? 24 : 12,
          }}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: COLORS.inputBg,
              borderRadius: 24,
              paddingHorizontal: 16,
              paddingVertical: Platform.OS === "ios" ? 12 : 8,
              marginRight: 10,
              borderWidth: 1,
              borderColor: COLORS.border,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Ionicons
              name="chatbubble-outline"
              size={16}
              color={COLORS.textMuted}
              style={{ marginRight: 8 }}
            />
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Tanyakan seputar Islam..."
              placeholderTextColor={COLORS.textMuted}
              style={{ fontSize: 14, color: COLORS.white, padding: 0, flex: 1 }}
              multiline
              onSubmitEditing={() => handleSend()}
              returnKeyType="send"
              editable={!loading}
            />
          </View>

          <TouchableOpacity
            onPress={() => handleSend()}
            disabled={!input.trim() || loading}
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor:
                input.trim() && !loading ? COLORS.accent : COLORS.iconBg,
              alignItems: "center",
              justifyContent: "center",
              borderWidth: 1,
              borderColor:
                input.trim() && !loading ? COLORS.accent : COLORS.border,
            }}
          >
            <Ionicons
              name="send"
              size={18}
              color={
                input.trim() && !loading ? COLORS.background : COLORS.textMuted
              }
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = {
  infoCard: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    backgroundColor: "rgba(212, 175, 95, 0.05)",
    borderRadius: 10,
    padding: 12,
    marginTop: 12,
    gap: 8,
    borderWidth: 1,
    borderColor: "rgba(212, 175, 95, 0.1)",
  },
  infoText: {
    fontSize: 11,
    color: "#B0B8C5",
    flex: 1,
  },
};
