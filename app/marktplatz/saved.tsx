import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Screen, SectionHeader, useTheme } from "@/components/Screen";
import { listings } from "@/components/marketplace";

const saved = listings.filter((l) => ["1", "3", "6"].includes(l.id));

export default function Saved() {
  const c = useTheme();
  return (
    <Screen title="Merkliste" subtitle="Deine gespeicherten Anzeigen" onClose={() => router.back()}>
      <SectionHeader>Gemerkt</SectionHeader>
      <View style={ss.cardGrid}>
        {saved.map((l) => (
          <Pressable
            key={l.id}
            style={ss.card}
            onPress={() => router.push({ pathname: "/listing/[id]", params: { id: l.id } })}>
            <View style={[ss.photo, { backgroundColor: c.tile }]}>
              <l.Icon color={c.tileIcon} size={34} strokeWidth={1.6} />
            </View>
            <Text style={[ss.price, { color: c.text }]}>{l.price}</Text>
            <Text style={[ss.cardTitle, { color: c.text }]} numberOfLines={1}>{l.title}</Text>
            <Text style={[ss.cardLoc, { color: c.sub }]} numberOfLines={1}>{l.loc}</Text>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

const ss = StyleSheet.create({
  cardGrid: { flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 12 },
  card: { width: "50%", paddingHorizontal: 4, paddingVertical: 8 },
  photo: { width: "100%", height: 130, borderRadius: 14, alignItems: "center", justifyContent: "center", marginBottom: 8 },
  price: { fontSize: 16, fontWeight: "800" },
  cardTitle: { marginTop: 2, fontSize: 14, fontWeight: "500" },
  cardLoc: { marginTop: 2, fontSize: 12 },
});
