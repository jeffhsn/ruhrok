import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Camera, ChevronRight } from "lucide-react-native";
import { Cell, Screen, Section, SectionHeader, useTheme } from "@/components/Screen";

const fields = [
  { label: "Titel", value: "z. B. Sofa, 3-Sitzer" },
  { label: "Kategorie", value: "wählen" },
  { label: "Zustand", value: "Gut" },
  { label: "Preis", value: "0 € / verschenken" },
  { label: "Standort", value: "Bochum" },
  { label: "Beschreibung", value: "Beschreibe deinen Artikel" },
];

export default function Sell() {
  const c = useTheme();
  return (
    <Screen title="Verkaufen" subtitle="In 1 Minute inseriert" onBack={() => router.back()}>
      <SectionHeader>Fotos</SectionHeader>
      <View style={ss.photoRow}>
        {[0, 1, 2].map((i) => (
          <View key={i} style={[ss.photoBox, { backgroundColor: c.tile, borderColor: c.tile }]}>
            <Camera color={c.sub} size={22} strokeWidth={2} />
          </View>
        ))}
      </View>

      <SectionHeader>Details</SectionHeader>
      <Section>
        {fields.map((f) => (
          <Cell key={f.label}>
            <Text style={[ss.label, { color: c.text }]}>{f.label}</Text>
            <View style={ss.right}>
              <Text style={[ss.value, { color: c.sub }]} numberOfLines={1}>{f.value}</Text>
              <ChevronRight color={c.time} size={20} />
            </View>
          </Cell>
        ))}
      </Section>

      <View style={ss.actionRow}>
        <View style={[ss.actionBtn, { backgroundColor: c.text }]}>
          <Text style={[ss.actionText, { color: c.bg }]}>Veröffentlichen</Text>
        </View>
      </View>
    </Screen>
  );
}

const ss = StyleSheet.create({
  photoRow: { flexDirection: "row", gap: 10, paddingHorizontal: 16 },
  photoBox: { flex: 1, height: 92, borderRadius: 14, borderWidth: 1.5, alignItems: "center", justifyContent: "center" },
  label: { flex: 1, fontSize: 16 },
  right: { flexDirection: "row", alignItems: "center", gap: 6, maxWidth: "60%" },
  value: { fontSize: 14, flexShrink: 1 },
  actionRow: { paddingHorizontal: 16, paddingTop: 24 },
  actionBtn: { alignItems: "center", justifyContent: "center", height: 52, borderRadius: 14 },
  actionText: { fontSize: 16, fontWeight: "700" },
});
