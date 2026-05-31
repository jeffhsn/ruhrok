import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { ChevronRight } from "lucide-react-native";
import { Cell, Screen, Section, SectionHeader, useTheme } from "@/components/Screen";
import { listings } from "@/components/marketplace";

const mine = listings.filter((l) => ["2", "5"].includes(l.id));

export default function Profile() {
  const c = useTheme();
  return (
    <Screen title="Konto" subtitle="Dein Marktplatz-Profil" onClose={() => router.back()}>
      <Section>
        <Cell style={ss.profileCell}>
          <View style={[ss.avatar, { backgroundColor: c.tile }]}>
            <Text style={[ss.avatarLetter, { color: c.tileIcon }]}>R</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[ss.name, { color: c.text }]}>Ruhri</Text>
            <Text style={[ss.meta, { color: c.sub }]}>4,9 ★ (38) · seit 2024</Text>
          </View>
          <ChevronRight color={c.time} size={20} />
        </Cell>
      </Section>

      <View style={ss.stats}>
        {[
          { n: "2", l: "Aktiv" },
          { n: "17", l: "Verkauft" },
          { n: "38", l: "Bewertungen" },
        ].map((s) => (
          <View key={s.l} style={ss.stat}>
            <Text style={[ss.statN, { color: c.text }]}>{s.n}</Text>
            <Text style={[ss.meta, { color: c.sub }]}>{s.l}</Text>
          </View>
        ))}
      </View>

      <SectionHeader>Meine Anzeigen</SectionHeader>
      <Section>
        {mine.map((l) => (
          <Cell key={l.id}>
            <View style={[ss.thumb, { backgroundColor: c.tile }]}>
              <l.Icon color={c.tileIcon} size={22} strokeWidth={2} />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={[ss.itemTitle, { color: c.text }]} numberOfLines={1}>{l.title}</Text>
              <Text style={[ss.meta, { color: c.sub }]}>{l.loc}</Text>
            </View>
            <Text style={[ss.price, { color: c.text }]}>{l.price}</Text>
          </Cell>
        ))}
      </Section>
    </Screen>
  );
}

const ss = StyleSheet.create({
  profileCell: { paddingVertical: 16 },
  avatar: { height: 56, width: 56, borderRadius: 28, alignItems: "center", justifyContent: "center" },
  avatarLetter: { fontSize: 22, fontWeight: "700" },
  name: { fontSize: 18, fontWeight: "700", marginLeft: 14 },
  meta: { fontSize: 13, marginLeft: 14 },
  stats: { flexDirection: "row", paddingHorizontal: 16, paddingTop: 6 },
  stat: { flex: 1 },
  statN: { fontSize: 22, fontWeight: "800" },
  thumb: { height: 46, width: 46, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  itemTitle: { fontSize: 16, fontWeight: "500" },
  price: { fontSize: 15, fontWeight: "700" },
});
