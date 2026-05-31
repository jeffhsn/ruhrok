import { Armchair, Bike, Smartphone, Baby, BookOpen, Flower2, Shirt, Drill, type LucideIcon } from "lucide-react-native";

export type Listing = {
  id: string;
  title: string;
  price: string;
  loc: string;
  posted: string;
  seller: string;
  rating: string;
  desc: string;
  Icon: LucideIcon;
};

export const listings: Listing[] = [
  { id: "1", title: "Sofa, 3-Sitzer, grau", price: "80 €", loc: "1,5 km · Bochum", posted: "vor 2 Std.", seller: "Mara", rating: "4,9 ★ (38)", desc: "Bequemes 3-Sitzer-Sofa in Grau, kaum genutzt. Tierfreier Nichtraucherhaushalt. Nur Selbstabholung in Bochum-Innenstadt.", Icon: Armchair },
  { id: "2", title: "Rennrad 28″, RH 56", price: "240 €", loc: "2,3 km · Essen", posted: "heute", seller: "Tobias", rating: "5,0 ★ (12)", desc: "Leichtes Aluminium-Rennrad, frisch gewartet, neue Reifen. Ideal für den RS1. Probefahrt möglich.", Icon: Bike },
  { id: "3", title: "iPhone 12, 128 GB", price: "310 €", loc: "3,0 km · Dortmund", posted: "gestern", seller: "Lea", rating: "4,8 ★ (54)", desc: "iPhone 12 in Top-Zustand, 128 GB, Akku 89 %. Mit Hülle und Ladekabel. Keine Kratzer.", Icon: Smartphone },
  { id: "4", title: "Kinderwagen", price: "0 €", loc: "Essen · zu verschenken", posted: "vor 3 Std.", seller: "Familie K.", rating: "neu", desc: "Gut erhaltener Kinderwagen, wird verschenkt an Selbstabholer. Muss diese Woche raus.", Icon: Baby },
  { id: "5", title: "Bücherkiste (40×)", price: "15 €", loc: "Bochum · heute", posted: "heute", seller: "Jonas", rating: "4,7 ★ (9)", desc: "Gemischte Kiste mit ~40 Romanen und Krimis. Komplett oder einzeln.", Icon: BookOpen },
  { id: "6", title: "Monstera, groß", price: "25 €", loc: "Dortmund · gestern", posted: "gestern", seller: "Aylin", rating: "5,0 ★ (21)", desc: "Große, gesunde Monstera mit vielen Blättern. Topf inklusive.", Icon: Flower2 },
  { id: "7", title: "Winterjacke, Größe M", price: "30 €", loc: "Duisburg · neu", posted: "vor 1 Std.", seller: "Sven", rating: "4,6 ★ (7)", desc: "Warme Winterjacke, Größe M, einmal getragen. Wasserabweisend.", Icon: Shirt },
  { id: "8", title: "Bohrmaschine", price: "45 €", loc: "1,1 km · Essen", posted: "heute", seller: "Werkstatt Pott", rating: "4,9 ★ (130)", desc: "Schlagbohrmaschine mit Koffer und Bohrer-Set. Voll funktionsfähig.", Icon: Drill },
];

export function findListing(id?: string) {
  return listings.find((l) => l.id === id);
}
