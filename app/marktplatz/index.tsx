import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Search, Plus } from "lucide-react-native";
import { Chips, Screen, SectionHeader, useTheme } from "@/components/Screen";
import { listings } from "@/components/marketplace";

export default function MarktBrowse() {
  const c = useTheme();
  return (
    <Screen
      title="Marktplatz"
      subtitle="Kaufen & verkaufen im Pott"
      onBack={() => router.back()}
      action={{ Icon: Plus, onPress: () => router.navigate("/marktplatz/sell") }}>
      <View style={ss.searchWrap}>
        <View style={[ss.search, { backgroundColor: c.tile }]}>
          <Search color={c.sub} size={18} strokeWidth={2} />
          <Text style={[ss.searchText, { color: c.sub }]}>Im Marktplatz suchen</Text>
        </View>
      </View>

      <Chips items={["Alles", "Auto", "Möbel", "Elektronik", "Mode", "Garten", "Kinder", "Sport", "Bücher"]} />

      <SectionHeader>In deiner Nähe</SectionHeader>
      <View style={ss.cardGrid}>
        {listings.map((l) => (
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
  searchWrap: { paddingHorizontal: 16, paddingTop: 8 },
  search: { flexDirection: "row", alignItems: "center", gap: 8, height: 40, borderRadius: 12, paddingHorizontal: 12 },
  searchText: { fontSize: 15 },
  cardGrid: { flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 12 },
  card: { width: "50%", paddingHorizontal: 4, paddingVertical: 8 },
  photo: { width: "100%", height: 130, borderRadius: 14, alignItems: "center", justifyContent: "center", marginBottom: 8 },
  price: { fontSize: 16, fontWeight: "800" },
  cardTitle: { marginTop: 2, fontSize: 14, fontWeight: "500" },
  cardLoc: { marginTop: 2, fontSize: 12 },
});
