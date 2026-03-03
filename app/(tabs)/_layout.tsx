import { Tabs } from "expo-router";
import { View, Text, StyleSheet, Platform } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#0F1A24",
          borderTopWidth: 1,
          borderTopColor: "rgba(212, 175, 95, 0.2)",
          height: Platform.OS === "ios" ? 60 + insets.bottom : 60,
          paddingBottom: Platform.OS === "ios" ? insets.bottom : 8,
          paddingTop: 8,
        },
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#D4AF5F",
        tabBarInactiveTintColor: "rgba(176, 184, 197, 0.6)",
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "500",
          marginBottom: Platform.OS === "ios" ? 0 : 4,
        },
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Beranda",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? "home" : "home-outline"} 
              size={22} 
              color={color} 
            />
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: "Al-Qur'an",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? "book" : "book-outline"} 
              size={22} 
              color={color} 
            />
          ),
        }}
      />

      <Tabs.Screen
        name="ai"
        options={{
          title: "AI",
          tabBarIcon: ({ color, focused }) => (
            <View style={[
              styles.centerButton,
              focused && styles.centerButtonActive
            ]}>
              <Ionicons 
                name="sparkles" 
                size={24} 
                color={focused ? "#0F1A24" : "#D4AF5F"} 
              />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="artikel"
        options={{
          title: "Artikel",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? "newspaper" : "newspaper-outline"} 
              size={22} 
              color={color} 
            />
          ),
        }}
      />

      <Tabs.Screen
        name="pengaturan"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? "settings" : "settings-outline"} 
              size={22} 
              color={color} 
            />
          ),
        }}
      />
    </Tabs>
  );
}
const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#0F1A24",
    borderTopWidth: 1,
    borderTopColor: "rgba(212, 175, 95, 0.2)",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: "500",
    marginBottom: Platform.OS === "ios" ? 0 : 4,
  },
  centerButton: {
    backgroundColor: "#1A2535",
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "rgba(212, 175, 95, 0.3)",
    marginBottom: 30,
  },
  centerButtonActive: {
    backgroundColor: "#D4AF5F",
    borderColor: "#FFFFFF",
  },
});