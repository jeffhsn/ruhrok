import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Screen, Section, Cell, useTheme } from "@/components/Screen";

const threads = [
  { name: "Mara", item: "Sofa, 3-Sitzer", last: "Ist es noch verfügbar?", time: "jetzt", unread: 1 },
  { name: "Tobias", item: "Rennrad 28″", last: "Wäre 220 € ok?", time: "12:10", unread: 2 },
  { name: "Lea", item: "iPhone 12", last: "Super, dann morgen 18 Uhr.", time: "Mo", unread: 0 },
  { name: "Sven", item: "Winterjacke", last: "Danke!", time: "So", unread: 0 },
];

export default function Messages() {
  const c = useTheme();
  return (
    <Screen title="Nachrichten" subtitle="Käufer:innen & Verkäufer:innen" onClose={() => router.back()}>
      <Section>
        {threads.map((t) => (
          <Cell key={t.name}>
            <View style={[ss.avatar, { backgroundColor: c.tile }]}>
              <Text style={[ss.avatarLetter, { color: c.tileIcon }]}>{t.name.charAt(0)}</Text>
            </View>
            <View style={ss.body}>
              <View style={ss.topRow}>
                <Text style={[ss.name, { color: c.text }]} numberOfLines={1}>
                  {t.name} · <Text style={{ color: c.sub }}>{t.item}</Text>
                </Text>
                <Text style={[ss.time, { color: t.unread ? c.text : c.time }]}>{t.time}</Text>
              </View>
              <View style={ss.bottomRow}>
                <Text style={[ss.last, { color: c.sub }]} numberOfLines={1}>{t.last}</Text>
                {t.unread > 0 ? (
                  <View style={[ss.badge, { backgroundColor: c.notify }]}>
                    <Text style={ss.badgeText}>{t.unread}</Text>
                  </View>
                ) : null}
              </View>
            </View>
          </Cell>
        ))}
      </Section>
    </Screen>
  );
}

const ss = StyleSheet.create({
  avatar: { height: 48, width: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" },
  avatarLetter: { fontSize: 19, fontWeight: "600" },
  body: { flex: 1, marginLeft: 12 },
  topRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  bottomRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 4 },
  name: { flexShrink: 1, fontSize: 16, fontWeight: "600", paddingRight: 12 },
  time: { fontSize: 12 },
  last: { flex: 1, paddingRight: 12, fontSize: 14 },
  badge: { height: 19, minWidth: 19, alignItems: "center", justifyContent: "center", borderRadius: 10, paddingHorizontal: 5 },
  badgeText: { fontSize: 11, fontWeight: "700", color: "#ffffff" },
});
