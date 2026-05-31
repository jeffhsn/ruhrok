import { useLocalSearchParams, router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Plus, ChevronRight, MapPin, Package } from "lucide-react-native";
import { Cell, Chips, Screen, Section, SectionHeader, useTheme } from "@/components/Screen";

/**
 * Generic app shell for apps not yet custom-built. Fully-built apps (e.g.
 * Marktplatz) have their own route with their own bottom-tab navigation.
 */
const meta: Record<string, { purpose: string; tabs: string[]; action: string }> = {
  Jobs: { purpose: "Arbeit & Aushilfen im Pott", tabs: ["Alle", "In der Nähe", "Vollzeit", "Teilzeit"], action: "Job ausschreiben" },
  Events: { purpose: "Was läuft — und mitmachen", tabs: ["Heute", "Diese Woche", "Kostenlos"], action: "Event erstellen" },
  Gruppen: { purpose: "Leute mit gleichen Interessen", tabs: ["Für dich", "In der Nähe", "Neu"], action: "Gruppe gründen" },
};

export default function CategoryScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const c = useTheme();
  const name = slug ?? "App";
  const m = meta[name] ?? { purpose: `Alles rund um ${name} im Pott`, tabs: ["Übersicht", "In der Nähe", "Neu"], action: `${name} hinzufügen` };
  const items = [
    { title: `${name} #1`, meta: "1,2 km · heute" },
    { title: `${name} #2`, meta: "Essen · diese Woche" },
    { title: `${name} #3`, meta: "Dortmund · beliebt" },
  ];

  return (
    <Screen title={name} subtitle={m.purpose} onBack={() => router.back()} action={{ Icon: Plus, onPress: () => {} }}>
      <Chips items={m.tabs} />
      <SectionHeader>In deiner Nähe</SectionHeader>
      <Section>
        {items.map((it) => (
          <Cell key={it.title}>
            <View style={[ss.thumb, { backgroundColor: c.tile }]}>
              <Package color={c.tileIcon} size={22} strokeWidth={2} />
            </View>
            <View style={ss.body}>
              <Text style={[ss.title, { color: c.text }]} numberOfLines={1}>{it.title}</Text>
              <View style={ss.locRow}>
                <MapPin color={c.sub} size={12} strokeWidth={2} />
                <Text style={[ss.meta, { color: c.sub }]}>{it.meta}</Text>
              </View>
            </View>
            <ChevronRight color={c.time} size={20} />
          </Cell>
        ))}
      </Section>
    </Screen>
  );
}

const ss = StyleSheet.create({
  actionRow: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 4 },
  actionBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 48, borderRadius: 14 },
  actionText: { fontSize: 16, fontWeight: "700" },
  thumb: { height: 46, width: 46, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  body: { flex: 1, marginLeft: 12, marginRight: 8 },
  title: { fontSize: 16, fontWeight: "500" },
  meta: { fontSize: 13 },
  locRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 3 },
});
