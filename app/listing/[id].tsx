import { useLocalSearchParams, router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { MapPin, Clock, Heart, Send } from "lucide-react-native";
import { Screen, SectionHeader, useTheme } from "@/components/Screen";
import { findListing } from "@/components/marketplace";

export default function ListingScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const c = useTheme();
  const l = findListing(id);

  if (!l) {
    return (
      <Screen title="Anzeige" onBack={() => router.back()}>
        <Text style={{ color: c.sub, padding: 16 }}>Diese Anzeige gibt es nicht mehr.</Text>
      </Screen>
    );
  }

  return (
    <Screen title="Anzeige" onBack={() => router.back()}>
      <View style={[ss.photo, { backgroundColor: c.tile }]}>
        <l.Icon color={c.tileIcon} size={88} strokeWidth={1.4} />
      </View>

      <View style={ss.head}>
        <Text style={[ss.price, { color: c.text }]}>{l.price}</Text>
        <Text style={[ss.title, { color: c.text }]}>{l.title}</Text>
        <View style={ss.metaRow}>
          <MapPin color={c.sub} size={13} strokeWidth={2} />
          <Text style={[ss.meta, { color: c.sub }]}>{l.loc}</Text>
          <Clock color={c.sub} size={13} strokeWidth={2} />
          <Text style={[ss.meta, { color: c.sub }]}>{l.posted}</Text>
        </View>
      </View>

      <SectionHeader>Beschreibung</SectionHeader>
      <Text style={[ss.desc, { color: c.text }]}>{l.desc}</Text>

      <SectionHeader>Anbieter:in</SectionHeader>
      <View style={ss.seller}>
        <View style={[ss.avatar, { backgroundColor: c.tile }]}>
          <Text style={[ss.avatarLetter, { color: c.tileIcon }]}>{l.seller.charAt(0)}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[ss.sellerName, { color: c.text }]}>{l.seller}</Text>
          <Text style={[ss.meta, { color: c.sub }]}>{l.rating}</Text>
        </View>
      </View>

      <View style={ss.actions}>
        <View style={[ss.iconBtn, { borderColor: c.tile }]}>
          <Heart color={c.text} size={20} strokeWidth={2} />
        </View>
        <View style={[ss.primaryBtn, { backgroundColor: c.text }]}>
          <Send color={c.bg} size={17} strokeWidth={2.4} />
          <Text style={[ss.primaryText, { color: c.bg }]}>Nachricht senden</Text>
        </View>
      </View>
    </Screen>
  );
}

const ss = StyleSheet.create({
  photo: { marginHorizontal: 16, marginTop: 6, height: 240, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  head: { paddingHorizontal: 16, paddingTop: 14 },
  price: { fontSize: 26, fontWeight: "800" },
  title: { marginTop: 2, fontSize: 18, fontWeight: "600" },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 8 },
  meta: { fontSize: 13, marginRight: 8 },
  desc: { paddingHorizontal: 16, fontSize: 15, lineHeight: 22 },
  seller: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingVertical: 8 },
  avatar: { height: 44, width: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  avatarLetter: { fontSize: 18, fontWeight: "700" },
  sellerName: { fontSize: 16, fontWeight: "600" },
  actions: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingTop: 22 },
  iconBtn: { height: 52, width: 52, borderRadius: 14, borderWidth: 1.5, alignItems: "center", justifyContent: "center" },
  primaryBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, height: 52, borderRadius: 14 },
  primaryText: { fontSize: 16, fontWeight: "700" },
});
