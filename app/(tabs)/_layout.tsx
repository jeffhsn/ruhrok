import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";
import { MessageCircle, Users, Compass, User } from "lucide-react-native";

export default function TabLayout() {
  const scheme = useColorScheme() ?? "light";
  const isDark = scheme === "dark";

  const activeTint = isDark ? "#f4f4f4" : "#121212";
  const inactiveTint = isDark ? "#6a6a6a" : "#b8b8b8";
  const tabBarBg = isDark ? "#000000" : "#ffffff";

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: activeTint,
        tabBarInactiveTintColor: inactiveTint,
        tabBarStyle: {
          backgroundColor: tabBarBg,
          borderTopWidth: 0,
          elevation: 0,
          height: 84,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "500",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Chats",
          tabBarIcon: ({ color, size }) => (
            <MessageCircle color={color} size={size ?? 26} strokeWidth={2} />
          ),
        }}
      />
      <Tabs.Screen
        name="community"
        options={{
          title: "Community",
          tabBarIcon: ({ color, size }) => (
            <Users color={color} size={size ?? 26} strokeWidth={2} />
          ),
        }}
      />
      <Tabs.Screen
        name="discover"
        options={{
          title: "Entdecken",
          tabBarIcon: ({ color, size }) => (
            <Compass color={color} size={size ?? 26} strokeWidth={2} />
          ),
        }}
      />
      <Tabs.Screen
        name="me"
        options={{
          title: "Ich",
          tabBarIcon: ({ color, size }) => (
            <User color={color} size={size ?? 26} strokeWidth={2} />
          ),
        }}
      />
    </Tabs>
  );
}
