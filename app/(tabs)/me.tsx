import { StyleSheet, Text, View } from "react-native";
import {
  Wallet, CreditCard, Repeat, Ticket, TramFront, Tag as TagIcon, Bookmark,
  FileText, BadgeCheck, MapPin, House, Star, History, CalendarClock, Bell,
  ShieldCheck, MonitorSmartphone, Moon, Languages, Settings, CircleHelp,
  UserPlus, Share2, UserCog, HeartPulse, PieChart, Award, HandHeart, Leaf, BarChart3, QrCode, Cloud,
  Trash2, Banknote, TicketCheck, TrainFront, Ambulance, Map, Trash, ThumbsUp, TreeDeciduous,
  ClipboardPlus, KeyRound, Blocks, Globe, UserCheck, Info, LogOut, ChevronRight, type LucideIcon,
} from "lucide-react-native";
import { Cell, Grid, GridItem, Screen, Section, SectionHeader, useTheme } from "@/components/Screen";

// Me = personal / account only (you + household). No social activities — those live in Community.
const tools: GridItem[] = [
  // Ordered by everyday usefulness; unique icon per app; first 11 show, rest under "Mehr".
  { label: "Wallet", Icon: Wallet },
  { label: "Meine Tickets", Icon: TicketCheck },
  { label: "ÖPNV-Pass", Icon: TrainFront },
  { label: "Zahlungen", Icon: CreditCard },
  { label: "Dokumente", Icon: FileText },
  { label: "Ausweise", Icon: BadgeCheck, notify: true },
  { label: "Termine", Icon: CalendarClock, notify: true },
  { label: "Mitteilungen", Icon: Bell, notify: true },
  { label: "Meine Anzeigen", Icon: TagIcon },
  { label: "Notfallpass", Icon: Ambulance, notify: true },
  { label: "Gespeichert", Icon: Bookmark },
  { label: "Budget", Icon: PieChart },
  { label: "Adressen", Icon: Map },
  { label: "Müllkalender", Icon: Trash },
  { label: "Haushalt", Icon: House },
  { label: "Treuepunkte", Icon: Award },
  { label: "Verlauf", Icon: History },
  { label: "Bewertungen", Icon: ThumbsUp },
  { label: "Abos", Icon: Repeat },
  { label: "Nachhaltigkeit", Icon: TreeDeciduous },
  { label: "Statistik", Icon: BarChart3 },
  { label: "Mein Code", Icon: QrCode },
  { label: "Gesundheitsakte", Icon: ClipboardPlus },
  { label: "Datenschutz", Icon: ShieldCheck },
  { label: "Sicherheit", Icon: KeyRound },
  { label: "Geräte", Icon: MonitorSmartphone },
  { label: "Verbundene Apps", Icon: Blocks },
  { label: "Backup", Icon: Cloud },
  { label: "Darstellung", Icon: Moon },
  { label: "Sprache", Icon: Globe },
  { label: "Einladen", Icon: UserCheck },
  { label: "Empfehlen", Icon: Share2 },
  { label: "Konto", Icon: UserCog },
  { label: "Einstellungen", Icon: Settings },
  { label: "Hilfe", Icon: CircleHelp },
];

const activity: { title: string; meta: string; Icon: LucideIcon }[] = [
  { title: "Sofa verkauft", meta: "+80 € · gestern", Icon: Banknote },
  { title: "VRR-Monatsticket gekauft", meta: "Mo · −20 %", Icon: Ticket },
  { title: "Profil verifiziert", meta: "✓ · letzte Woche", Icon: BadgeCheck },
];

const appRows: { label: string; Icon: LucideIcon }[] = [
  { label: "Über RUHROK", Icon: Info },
  { label: "Abmelden", Icon: LogOut },
];

export default function MeScreen() {
  const c = useTheme();
  return (
    <Screen title="Ich" subtitle="Dein Leben im Pott, an einem Ort">
      <Section>
        <Cell style={ss.profileCell}>
          <View style={[ss.avatar, { backgroundColor: c.tile }]}>
            <Text style={[ss.avatarLetter, { color: c.tileIcon }]}>R</Text>
          </View>
          <View style={ss.profileInfo}>
            <Text style={[ss.profileName, { color: c.text }]}>Ruhri</Text>
            <Text style={[ss.profileSub, { color: c.sub }]}>RUHROK ID · 0049 1234 5678</Text>
          </View>
          <ChevronRight color={c.time} size={20} />
        </Cell>
      </Section>

      <SectionHeader>Schnellzugriff</SectionHeader>
      <Grid items={tools} max={12} group="me" />

      <SectionHeader>Letzte Aktivität</SectionHeader>
      <Section>
        {activity.map((a) => (
          <Cell key={a.title}>
            <View style={[ss.rowIcon, { backgroundColor: c.tile }]}>
              <a.Icon color={c.tileIcon} size={18} strokeWidth={2} />
            </View>
            <View style={ss.actBody}>
              <Text style={[ss.actTitle, { color: c.text }]} numberOfLines={1}>{a.title}</Text>
              <Text style={[ss.actMeta, { color: c.sub }]} numberOfLines={1}>{a.meta}</Text>
            </View>
            <ChevronRight color={c.time} size={20} />
          </Cell>
        ))}
      </Section>

      <SectionHeader>App</SectionHeader>
      <Section>
        {appRows.map(({ label, Icon }) => (
          <Cell key={label}>
            <View style={[ss.rowIcon, { backgroundColor: c.tile }]}>
              <Icon color={c.tileIcon} size={18} strokeWidth={2} />
            </View>
            <Text style={[ss.label, { color: c.text }]}>{label}</Text>
            <ChevronRight color={c.time} size={20} />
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
  profileInfo: { flex: 1, marginLeft: 14 },
  profileName: { fontSize: 18, fontWeight: "700" },
  profileSub: { marginTop: 3, fontSize: 12 },
  rowIcon: { height: 30, width: 30, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  label: { flex: 1, marginLeft: 12, fontSize: 16 },
  actBody: { flex: 1, marginLeft: 12, marginRight: 8 },
  actTitle: { fontSize: 16, fontWeight: "500" },
  actMeta: { marginTop: 2, fontSize: 13 },
});
