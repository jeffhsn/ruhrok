import { StyleSheet, Text, View } from "react-native";
import {
  MessageSquarePlus, Inbox, Hash, MessagesSquare, Star, BellOff, Archive, Trash2,
  UsersRound, Images, Languages, Mic, CircleDashed, Phone, Video, Banknote,
  MapPin, ListChecks, StickyNote, Bot, AlarmClock, Pin, Radio, FilePen, SendHorizontal, Boxes,
  Lightbulb, Users, TramFront, HandHeart, Megaphone, Newspaper, ShoppingBag, type LucideIcon,
} from "lucide-react-native";
import { Cell, Grid, GridItem, Screen, Section, SectionHeader, useTheme } from "@/components/Screen";

// Ordered by impact on the goal (talk & coordinate); first 11 show, rest under "Mehr".
const tools: GridItem[] = [
  { label: "Neuer Chat", Icon: MessageSquarePlus },
  { label: "Ungelesen", Icon: Inbox, notify: true },
  { label: "Gruppen", Icon: UsersRound },
  { label: "Kanäle", Icon: Hash },
  { label: "Übersetzer", Icon: Languages },
  { label: "Anrufe", Icon: Phone },
  { label: "Frag den Pott", Icon: MessagesSquare },
  { label: "Geld senden", Icon: Banknote },
  { label: "Standort", Icon: MapPin },
  { label: "Sprachnachricht", Icon: Mic },
  { label: "Status", Icon: CircleDashed },
  { label: "Videoanruf", Icon: Video },
  { label: "Umfragen", Icon: ListChecks },
  { label: "Notizen", Icon: StickyNote },
  { label: "Erinnerungen", Icon: AlarmClock },
  { label: "Assistent", Icon: Bot },
  { label: "Stadt-News", Icon: Newspaper },
  { label: "Broadcast", Icon: Radio },
  { label: "Communities", Icon: Boxes },
  { label: "Entwürfe", Icon: FilePen },
  { label: "Geplant", Icon: SendHorizontal },
  { label: "Angepinnt", Icon: Pin },
  { label: "Favoriten", Icon: Star },
  { label: "Medien", Icon: Images },
  { label: "Stumm", Icon: BellOff },
  { label: "Archiv", Icon: Archive },
  { label: "Papierkorb", Icon: Trash2 },
];

type Chat = { name: string; last: string; time: string; unread: number; Icon?: LucideIcon };

const pinned: Chat[] = [
  { name: "Frag den Pott", last: "Wo gibt's das beste Mantı in Duisburg?", time: "jetzt", unread: 2, Icon: MessagesSquare },
  { name: "ÖPNV-Alarm Ruhr", last: "U35 Bochum: Ersatzverkehr ab 20 Uhr", time: "11:02", unread: 0, Icon: TramFront },
];

const channels: Chat[] = [
  { name: "Pott-Ideen", last: "💡 Pop-up-Kino auf einer Halde — wer baut mit?", time: "14:20", unread: 5, Icon: Lightbulb },
  { name: "Nachbarschaftshilfe", last: "Wer hat eine Bohrmaschine zum Ausleihen?", time: "Mo", unread: 0, Icon: HandHeart },
  { name: "RUHROK Updates", last: "Neu: Events direkt in der App posten", time: "Fr", unread: 0, Icon: Megaphone },
  { name: "Ruhrpott News", last: "Neue VRR-Tarife ab Juni", time: "Mi", unread: 0, Icon: Newspaper },
];

const chats: Chat[] = [
  { name: "Bochum Stammtisch", last: "Treffen Freitag 19:00 — Bermudadreieck", time: "12:34", unread: 3, Icon: Users },
  { name: "Lena M.", last: "Passt dir Sa zum Klettern? 🧗", time: "11:48", unread: 1 },
  { name: "Essen Foodies", last: "Neues Café in Rüttenscheid — Empfehlung!", time: "Mo", unread: 0, Icon: Users },
  { name: "Marktplatz · Sofa", last: "Ist das Sofa noch zu haben?", time: "Mo", unread: 0, Icon: ShoppingBag },
  { name: "Dortmund 60+", last: "Danke für die Tipps zur Reha!", time: "So", unread: 0, Icon: Users },
  { name: "Flohmarkt-Crew", last: "Stand ist gebucht, 8 Uhr Aufbau", time: "Sa", unread: 0, Icon: Users },
];

function ChatList({ data }: { data: Chat[] }) {
  const c = useTheme();
  return (
    <Section>
      {data.map((conv) => (
        <Cell key={conv.name}>
          <View style={[ss.avatar, { backgroundColor: c.tile }]}>
            {conv.Icon ? (
              <conv.Icon color={c.tileIcon} size={22} strokeWidth={2} />
            ) : (
              <Text style={[ss.avatarLetter, { color: c.tileIcon }]}>{conv.name.charAt(0)}</Text>
            )}
          </View>
          <View style={ss.content}>
            <View style={ss.topRow}>
              <Text style={[ss.name, { color: c.text }]} numberOfLines={1}>
                {conv.name}
              </Text>
              <Text style={[ss.time, { color: c.time }]}>{conv.time}</Text>
            </View>
            <View style={ss.bottomRow}>
              <Text numberOfLines={1} style={[ss.last, { color: c.sub }]}>
                {conv.last}
              </Text>
              {conv.unread > 0 ? (
                <View style={[ss.badge, { backgroundColor: c.notify }]}>
                  <Text style={ss.badgeText}>{conv.unread}</Text>
                </View>
              ) : null}
            </View>
          </View>
        </Cell>
      ))}
    </Section>
  );
}

export default function ChatScreen() {
  return (
    <Screen title="RUHROK" subtitle="Reden, organisieren, dabei sein">
      <Grid items={tools} max={12} group="chats" />

      <SectionHeader>Angepinnt</SectionHeader>
      <ChatList data={pinned} />

      <SectionHeader>Kanäle</SectionHeader>
      <ChatList data={channels} />

      <SectionHeader>Chats</SectionHeader>
      <ChatList data={chats} />
    </Screen>
  );
}

const ss = StyleSheet.create({
  avatar: { height: 50, width: 50, borderRadius: 25, alignItems: "center", justifyContent: "center" },
  avatarLetter: { fontSize: 20, fontWeight: "600" },
  content: { flex: 1, marginLeft: 12 },
  topRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  bottomRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 4 },
  name: { flexShrink: 1, fontSize: 16, fontWeight: "600", paddingRight: 12 },
  time: { fontSize: 12 },
  last: { flex: 1, paddingRight: 12, fontSize: 14 },
  badge: { height: 19, minWidth: 19, alignItems: "center", justifyContent: "center", borderRadius: 10, paddingHorizontal: 5 },
  badgeText: { fontSize: 11, fontWeight: "700", color: "#ffffff" },
});
