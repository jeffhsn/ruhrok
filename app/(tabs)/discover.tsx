import { StyleSheet, Text, View } from "react-native";
import {
  ShoppingBag, Briefcase, Zap, Wrench, UtensilsCrossed, Bike, Store, Hammer,
  Building2, BedDouble, Ticket, TramFront, Car, GraduationCap, Sprout, Rocket,
  Landmark, Percent, Recycle, MapPin, HandCoins, PiggyBank,
  CarFront, Plug, Banknote, HeartPulse, Scissors, Dumbbell, Dog, Flower2, Shirt, Handshake,
  Coffee, Umbrella, Scale, Truck, Baby, Armchair, Smartphone,
  CarTaxiFront, SquareParking, Fuel, CalendarCheck, Salad, ShoppingCart, Pill, Stethoscope,
  PencilRuler, SprayCan, Wheat, Laptop, Building, Receipt, Gavel,
  School, BicepsFlexed, Coins, Target, Caravan, Warehouse, CookingPot, Presentation, PackageOpen, MapPinned,
  ChevronRight, type LucideIcon,
} from "lucide-react-native";
import { Cell, Grid, GridItem, Screen, Section, SectionHeader, Tag, useTheme } from "@/components/Screen";

const categories: GridItem[] = [
  // Ordered by daily economic impact; unique icon per app; first 11 show, rest under "Mehr".
  { label: "Marktplatz", Icon: ShoppingBag },
  { label: "Jobs", Icon: Briefcase },
  { label: "Gigs", Icon: Zap },
  { label: "ÖPNV", Icon: TramFront },
  { label: "Lieferung", Icon: Bike },
  { label: "Gastro", Icon: UtensilsCrossed },
  { label: "Angebote", Icon: Percent },
  { label: "Services", Icon: Wrench },
  { label: "Supermarkt", Icon: ShoppingCart },
  { label: "Shops", Icon: Store },
  { label: "Immobilien", Icon: Building2 },
  { label: "WG & Zimmer", Icon: BedDouble },
  { label: "Handwerk", Icon: Hammer },
  { label: "Tickets", Icon: Ticket },
  { label: "Essen retten", Icon: Salad },
  { label: "Apotheke", Icon: Pill },
  { label: "Ärzte", Icon: Stethoscope },
  { label: "Reservieren", Icon: CalendarCheck },
  { label: "Carsharing", Icon: CarFront },
  { label: "Taxi", Icon: CarTaxiFront },
  { label: "Parken", Icon: SquareParking },
  { label: "Tanken", Icon: Fuel },
  { label: "Auto", Icon: Caravan },
  { label: "Reparatur", Icon: Recycle },
  { label: "Secondhand", Icon: Shirt },
  { label: "Bildung", Icon: School },
  { label: "Nachhilfe", Icon: PencilRuler },
  { label: "Wochenmärkte", Icon: Sprout },
  { label: "Hofläden", Icon: Wheat },
  { label: "Beauty", Icon: Scissors },
  { label: "Fitness", Icon: BicepsFlexed },
  { label: "Gesundheit", Icon: HeartPulse },
  { label: "Tierbedarf", Icon: Dog },
  { label: "Garten", Icon: Flower2 },
  { label: "Putzhilfe", Icon: SprayCan },
  { label: "Finanzen", Icon: Coins },
  { label: "Sparen", Icon: PiggyBank },
  { label: "Versicherung", Icon: Umbrella },
  { label: "Energie", Icon: Plug },
  { label: "Förderungen", Icon: Landmark },
  { label: "Crowdfunding", Icon: Target },
  { label: "Startups", Icon: Rocket },
  { label: "Networking", Icon: Handshake },
  { label: "Coworking", Icon: Laptop },
  { label: "Großhandel", Icon: Warehouse },
  { label: "Foodtrucks", Icon: CookingPot },
  { label: "Messen", Icon: Presentation },
  { label: "Umzug", Icon: PackageOpen },
  { label: "Behörden", Icon: Building },
  { label: "Steuern", Icon: Receipt },
  { label: "Recht", Icon: Scale },
  { label: "Logistik", Icon: Truck },
  { label: "Auktionen", Icon: Gavel },
  { label: "Tourismus", Icon: MapPinned },
];

type Row = { title: string; meta: string; right?: string; tag?: string; Icon: LucideIcon };

const nearby: Row[] = [
  { title: "Coworking am Hafen", meta: "0,9 km · Tagespass ab 15 €", Icon: Building2 },
  { title: "Umzugshilfe gesucht — 2 Std.", meta: "1,4 km · heute", right: "40 €", Icon: Zap },
  { title: "Wochenmarkt Rüttenscheid", meta: "2,1 km · Sa 8–14 Uhr", Icon: Sprout },
];

const market: Row[] = [
  { title: "Sofa, 3-Sitzer, grau", meta: "1,5 km · gut erhalten", right: "80 €", Icon: Armchair },
  { title: "Rennrad 28 Zoll, RH 56", meta: "Essen · heute eingestellt", right: "240 €", Icon: Bike },
  { title: "iPhone 12, 128 GB", meta: "Dortmund · top Zustand", right: "310 €", Icon: Smartphone },
  { title: "Kinderwagen", meta: "Essen · zu verschenken", right: "0 €", Icon: Baby },
];

const jobs: Row[] = [
  { title: "KFZ-Mechatroniker (m/w/d)", meta: "Essen · Werkstatt Pott", right: "Vollzeit", Icon: Wrench },
  { title: "Barista (Teilzeit)", meta: "Bochum · Café Schwarzgold", right: "Teilzeit", Icon: Coffee },
  { title: "Lieferfahrer:in (E-Bike)", meta: "flexibel · Flink Pott", right: "Minijob", Icon: Bike },
];

const opened: Row[] = [
  { title: "Café Schwarzgold", meta: "Café · Bochum-Innenstadt", tag: "NEU", Icon: Coffee },
  { title: "Schnitt & Pott", meta: "Friseur · Essen-Rüttenscheid", tag: "NEU", Icon: Scissors },
  { title: "Glückauf Gym", meta: "Fitness · Dortmund-Hörde", tag: "NEU", Icon: Dumbbell },
];

const deals: Row[] = [
  { title: "2-für-1 Currywurst", meta: "Pommesbude Pott · bis So", right: "−50%", Icon: UtensilsCrossed },
  { title: "VRR-Ticket für Neukund:innen", meta: "Mobilität · diesen Monat", right: "−20%", Icon: TramFront },
  { title: "Reparatur-Café", meta: "Sa · Unperfekthaus Essen", right: "0 €", Icon: Recycle },
];

function ListRows({ data }: { data: Row[] }) {
  const c = useTheme();
  return (
    <Section>
      {data.map(({ title, meta, right, tag, Icon }) => (
        <Cell key={title}>
          <View style={[ss.thumb, { backgroundColor: c.tile }]}>
            <Icon color={c.tileIcon} size={22} strokeWidth={2} />
          </View>
          <View style={ss.listText}>
            <View style={ss.titleRow}>
              <Text style={[ss.listTitle, { color: c.text }]} numberOfLines={1}>
                {title}
              </Text>
              {tag ? <Tag>{tag}</Tag> : null}
            </View>
            <Text style={[ss.listMeta, { color: c.sub }]} numberOfLines={1}>
              {meta}
            </Text>
          </View>
          {right ? <Text style={[ss.right, { color: c.text }]}>{right}</Text> : <ChevronRight color={c.time} size={20} />}
        </Cell>
      ))}
    </Section>
  );
}

export default function DiscoverScreen() {
  return (
    <Screen title="Entdecken" subtitle="Wirtschaft & Angebote im Pott">
      <Grid items={categories} max={12} group="discover" />

      <SectionHeader>In deiner Nähe</SectionHeader>
      <ListRows data={nearby} />

      <SectionHeader>Marktplatz</SectionHeader>
      <ListRows data={market} />

      <SectionHeader>Jobs im Pott</SectionHeader>
      <ListRows data={jobs} />

      <SectionHeader>Neu eröffnet</SectionHeader>
      <ListRows data={opened} />

      <SectionHeader>Angebote</SectionHeader>
      <ListRows data={deals} />
    </Screen>
  );
}

const ss = StyleSheet.create({
  thumb: { height: 46, width: 46, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  listText: { flex: 1, marginLeft: 12, marginRight: 8 },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  listTitle: { flexShrink: 1, fontSize: 16, fontWeight: "500" },
  listMeta: { marginTop: 3, fontSize: 13 },
  right: { fontSize: 15, fontWeight: "700" },
});
