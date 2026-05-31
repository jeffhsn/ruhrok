import { StyleSheet, Text, View } from "react-native";
import {
  CalendarDays, Users, Trophy, Dumbbell, HandHeart, HeartHandshake,
  Sparkles, Languages, Gift, Megaphone, Baby, PartyPopper,
  Music, Palette, GraduationCap, Leaf, Dog, Church,
  Beer, Coffee, Activity, Accessibility, Vote, Theater, Tent,
  Car, BedDouble, ArrowLeftRight, BookOpen, Gamepad2, UserPlus, HandCoins, Siren, TramFront, Trees,
  Speech, Armchair, Route, Flag, PackageSearch,
  Footprints, Dices, ShoppingBasket, Bike, MapPin, ChevronRight, type LucideIcon,
} from "lucide-react-native";
import { Cell, Grid, GridItem, Screen, Section, SectionHeader, Tag, useTheme } from "@/components/Screen";

// Ordered by impact on social life; first 11 show, rest under "Mehr".
const categories: GridItem[] = [
  { label: "Events", Icon: CalendarDays },
  { label: "Gruppen", Icon: Users },
  { label: "Neu im Pott", Icon: Sparkles, notify: true },
  { label: "Nachbarschaft", Icon: HandHeart },
  { label: "Sport-Buddy", Icon: Dumbbell },
  { label: "Freunde finden", Icon: UserPlus },
  { label: "Tandem", Icon: Speech },
  { label: "Ehrenamt", Icon: HeartHandshake },
  { label: "Ausgehen", Icon: PartyPopper },
  { label: "Vereine", Icon: Trophy },
  { label: "Familie", Icon: Baby },
  { label: "Mitfahren", Icon: Car },
  { label: "Spieleabend", Icon: Gamepad2 },
  { label: "Lesekreis", Icon: BookOpen },
  { label: "Musik", Icon: Music },
  { label: "Kunst", Icon: Palette },
  { label: "Kultur", Icon: Theater },
  { label: "Sport", Icon: Activity },
  { label: "Uni & Studis", Icon: GraduationCap },
  { label: "Senioren", Icon: Accessibility },
  { label: "Couchsurfing", Icon: Armchair },
  { label: "Skill-Tausch", Icon: ArrowLeftRight },
  { label: "Stammtisch", Icon: Beer },
  { label: "Sprachcafé", Icon: Coffee },
  { label: "Verschenken", Icon: Gift },
  { label: "Tier-Treffen", Icon: Dog },
  { label: "Umwelt", Icon: Leaf },
  { label: "Stadtgarten", Icon: Trees },
  { label: "Camping", Icon: Tent },
  { label: "Spenden", Icon: HandCoins },
  { label: "Initiativen", Icon: Megaphone },
  { label: "Politik", Icon: Vote },
  { label: "Warnungen", Icon: Siren },
  { label: "Pendler", Icon: Route },
  { label: "Glaube", Icon: Church },
  { label: "Demos", Icon: Flag },
  { label: "Fundbüro", Icon: PackageSearch },
];

type Event = { title: string; meta: string; live?: boolean; Icon: LucideIcon };

const today: Event[] = [
  { title: "Feierabend-Lauf am Kanal", meta: "heute 18:30 · Duisburg · 24 dabei", live: true, Icon: Footprints },
  { title: "Brettspiel-Abend", meta: "heute 20:00 · Bochum · 11 dabei", Icon: Dices },
  { title: "Open Stage — Live-Musik", meta: "heute 21:00 · Bochum · 63 dabei", Icon: Music },
];

const week: Event[] = [
  { title: "Sonntags-Flohmarkt", meta: "So 07:00 · Zollverein Essen · 38 dabei", Icon: ShoppingBasket },
  { title: "Feierabend-Radtour", meta: "Mi 18:00 · RS1 Mülheim → Essen · 17 dabei", Icon: Bike },
  { title: "Urban-Sketching-Treff", meta: "Sa 14:00 · Dortmunder U · 9 dabei", Icon: Palette },
];

const groups: { name: string; meta: string; tag?: string; Icon: LucideIcon }[] = [
  { name: "Pott-Wanderer", meta: "1,2 km · 312 Mitglieder", Icon: Footprints },
  { name: "Ruhrgebiet Foodies", meta: "beliebt · 1.840 Mitglieder", Icon: Users },
  { name: "Neu im Pott", meta: "für Neue · 156 Mitglieder", tag: "NEU", Icon: Sparkles },
];

const people = [
  { name: "Lena", info: "1,8 km · sucht Kletterpartner:in" },
  { name: "Jonas", info: "Essen · neu hier, mag Radtouren" },
  { name: "Aylin", info: "Dortmund · Fotografie & Streetart" },
  { name: "Mehmet", info: "Duisburg · Tandem DE/TR" },
];

function Rows({ data }: { data: { title: string; meta: string; live?: boolean; tag?: string; Icon: LucideIcon }[] }) {
  const c = useTheme();
  return (
    <Section>
      {data.map((e) => (
        <Cell key={e.title}>
          <View style={[ss.tile, { backgroundColor: c.tile }]}>
            <e.Icon color={c.tileIcon} size={22} strokeWidth={2} />
          </View>
          <View style={ss.body}>
            <View style={ss.titleRow}>
              <Text style={[ss.title, { color: c.text }]} numberOfLines={1}>
                {e.title}
              </Text>
              {e.live ? <Tag>LIVE</Tag> : e.tag ? <Tag>{e.tag}</Tag> : null}
            </View>
            <Text style={[ss.meta, { color: c.sub }]} numberOfLines={1}>
              {e.meta}
            </Text>
          </View>
          <ChevronRight color={c.time} size={20} />
        </Cell>
      ))}
    </Section>
  );
}

export default function CommunityScreen() {
  const c = useTheme();
  return (
    <Screen title="Community" subtitle="Leute treffen, was erleben">
      <Grid items={categories} max={12} group="community" />

      <SectionHeader>Heute im Pott</SectionHeader>
      <Rows data={today} />

      <SectionHeader>Diese Woche</SectionHeader>
      <Rows data={week} />

      <SectionHeader>Gruppen für dich</SectionHeader>
      <Rows data={groups.map((g) => ({ title: g.name, meta: g.meta, tag: g.tag, Icon: g.Icon }))} />

      <SectionHeader>Leute kennenlernen</SectionHeader>
      <Section>
        {people.map((p) => (
          <Cell key={p.name}>
            <View style={[ss.personAvatar, { backgroundColor: c.tile }]}>
              <Text style={[ss.personLetter, { color: c.tileIcon }]}>{p.name.charAt(0)}</Text>
            </View>
            <View style={ss.body}>
              <Text style={[ss.title, { color: c.text }]}>{p.name}</Text>
              <View style={ss.locRow}>
                <MapPin color={c.sub} size={12} strokeWidth={2} />
                <Text style={[ss.meta, { color: c.sub }]} numberOfLines={1}>
                  {p.info}
                </Text>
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
  tile: { height: 46, width: 46, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  personAvatar: { height: 46, width: 46, borderRadius: 23, alignItems: "center", justifyContent: "center" },
  personLetter: { fontSize: 18, fontWeight: "600" },
  body: { flex: 1, marginLeft: 12, marginRight: 8 },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  title: { flexShrink: 1, fontSize: 16, fontWeight: "600" },
  meta: { marginTop: 3, fontSize: 13 },
  locRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 3 },
});
