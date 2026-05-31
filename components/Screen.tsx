import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Pressable, ScrollView, StyleSheet, Text, TextStyle, useColorScheme, View, ViewStyle } from "react-native";
import { router } from "expo-router";
import { Bell, Search, ChevronDown, ChevronLeft, ChevronUp, type LucideIcon } from "lucide-react-native";

/**
 * RUHROK palette — clean monochrome base (black / grey / white). Red is reserved
 * for notifications only. (A richer color logic may come later.)
 */
export const palette = {
  light: {
    bg: "#ffffff",
    text: "#121212",
    sub: "#8c8c8c",
    time: "#b3b3b3",
    tile: "#f1f1f3",
    tileIcon: "#2b2b2b",
    groupGap: "#f0f0f2",
    accent: "#2f6df0",
    accentSoft: "#e9f0fe",
    onAccent: "#ffffff",
    notify: "#fa3b3b",
  },
  dark: {
    bg: "#000000",
    text: "#f4f4f4",
    sub: "#8c8c8c",
    time: "#6a6a6a",
    tile: "#1c1c1c",
    tileIcon: "#e8e8e8",
    groupGap: "#101010",
    accent: "#4c87ff",
    accentSoft: "#13233f",
    onAccent: "#ffffff",
    notify: "#ff453a",
  },
};

export type Theme = typeof palette.light;

export function useTheme(): Theme {
  return useColorScheme() === "dark" ? palette.dark : palette.light;
}

/** True inside an app sub-screen (back/close header); used to drop the grey section gaps. */
const InAppContext = React.createContext(false);

export const swatches = ["#2f6df0", "#6c5ce7", "#12b5c9", "#f59f00", "#e64980", "#3b5bdb", "#0fa3a3", "#e8590c"];
export function swatch(i: number) {
  return swatches[i % swatches.length];
}

type ScreenProps = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  onClose?: () => void;
  action?: { Icon: LucideIcon; onPress: () => void };
  notifications?: boolean;
  children?: React.ReactNode;
};

export function Screen({ title, subtitle, onBack, onClose, action, notifications = true, children }: ScreenProps) {
  const c = useTheme();
  const actions = (
    <View style={ss.headerActions}>
      <View style={[ss.headerAction, { backgroundColor: c.tile }]}>
        <Search color={c.tileIcon} size={19} strokeWidth={2} />
      </View>
      <View style={[ss.headerAction, { backgroundColor: c.tile }]}>
        <Bell color={c.tileIcon} size={19} strokeWidth={2} />
        {notifications ? <View style={[ss.notifyDot, { backgroundColor: c.notify, borderColor: c.bg }]} /> : null}
      </View>
    </View>
  );
  const titles = (
    <>
      <Text style={[ss.title, { color: c.text }]}>{title}</Text>
      {subtitle ? <Text style={[ss.subtitle, { color: c.sub }]}>{subtitle}</Text> : null}
    </>
  );
  return (
    <InAppContext.Provider value={!!(onBack || onClose)}>
    <SafeAreaView edges={["top"]} style={[ss.container, { backgroundColor: c.bg }]}>
      <View style={ss.header}>
        {onBack || onClose ? (
          <View style={ss.navBar}>
            <Pressable onPress={onClose ?? onBack} style={[ss.headerAction, { backgroundColor: c.tile }]} hitSlop={8}>
              {onClose ? (
                <ChevronDown color={c.tileIcon} size={22} strokeWidth={2} />
              ) : (
                <ChevronLeft color={c.tileIcon} size={22} strokeWidth={2} />
              )}
            </Pressable>
            <View style={ss.navTitles}>
              <Text style={[ss.navTitle, { color: c.text }]} numberOfLines={1}>{title}</Text>
              {subtitle ? <Text style={[ss.subtitle, { color: c.sub }]} numberOfLines={1}>{subtitle}</Text> : null}
            </View>
            {action ? (
              <Pressable onPress={action.onPress} style={[ss.headerAction, { backgroundColor: c.tile }]} hitSlop={8}>
                <action.Icon color={c.tileIcon} size={20} strokeWidth={2.2} />
              </Pressable>
            ) : null}
          </View>
        ) : (
          <View style={ss.headerTop}>
            <View style={ss.headerTitles}>{titles}</View>
            {actions}
          </View>
        )}
      </View>
      <ScrollView contentContainerStyle={ss.scrollContent} showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
    </SafeAreaView>
    </InAppContext.Provider>
  );
}

/** Large bold section headline, preceded by a grey gap that separates content sections. */
export function SectionHeader({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  const c = useTheme();
  const inApp = React.useContext(InAppContext);
  return (
    <>
      {inApp ? null : <View style={[ss.sectionGap, { backgroundColor: c.groupGap }]} />}
      <Text style={[ss.sectionHeader, { color: c.text }, style]}>{children}</Text>
    </>
  );
}

/** A borderless group of stacked rows. */
export function Section({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={style}>{children}</View>;
}

/** A horizontally scrollable row of filter chips (first one active). */
export function Chips({ items, active = 0 }: { items: string[]; active?: number }) {
  const c = useTheme();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={ss.chips}>
      {items.map((label, i) => {
        const on = i === active;
        return (
          <View key={label} style={[ss.chip, { backgroundColor: on ? c.text : c.tile }]}>
            <Text style={[ss.chipText, { color: on ? c.bg : c.sub }]}>{label}</Text>
          </View>
        );
      })}
    </ScrollView>
  );
}

export type GridItem = { label: string; Icon: LucideIcon; notify?: boolean };

/**
 * The signature 4-per-row grid of monochrome icon tiles. Each tile opens its
 * own full-screen "mini-app" (a /category/[slug] route, no bottom tabs).
 * `max` caps how many show; tapping "Mehr" expands the rest INLINE (no new
 * screen), and "Weniger" collapses again.
 */
export function Grid({ items, max }: { items: GridItem[]; max?: number; group?: string }) {
  const c = useTheme();
  const [expanded, setExpanded] = React.useState(false);
  const collapsible = !!max && items.length > max;

  let tiles: GridItem[];
  if (collapsible && !expanded) {
    const hidden = items.slice(max! - 1);
    tiles = [
      ...items.slice(0, max! - 1),
      { label: "Mehr", Icon: ChevronDown, notify: hidden.some((t) => t.notify) },
    ];
  } else if (collapsible && expanded) {
    tiles = [...items, { label: "Weniger", Icon: ChevronUp }];
  } else {
    tiles = items;
  }

  const open = (label: string) => {
    if (label === "Mehr") setExpanded(true);
    else if (label === "Weniger") setExpanded(false);
    else if (label === "Marktplatz") router.push("/marktplatz");
    else router.push({ pathname: "/category/[slug]", params: { slug: label } });
  };

  return (
    <View style={ss.grid}>
      {tiles.map(({ label, Icon, notify }) => (
        <Pressable key={label} style={ss.tileWrap} onPress={() => open(label)}>
          <View style={[ss.tile, { backgroundColor: c.tile }]}>
            <Icon color={c.tileIcon} size={23} strokeWidth={2} />
            {notify ? <View style={[ss.tileDot, { backgroundColor: c.notify, borderColor: c.bg }]} /> : null}
          </View>
          <Text style={[ss.tileLabel, { color: c.text }]} numberOfLines={1}>
            {label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

/** A single full-width row. */
export function Cell({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[ss.cell, style]}>{children}</View>;
}

/** A filled black/white primary button. */
export function Button({ children }: { children: React.ReactNode }) {
  const c = useTheme();
  return (
    <View style={[ss.button, { backgroundColor: c.text }]}>
      <Text style={[ss.buttonText, { color: c.bg }]}>{children}</Text>
    </View>
  );
}

/** A small red pill, e.g. "NEU" / "LIVE" (notifications). */
export function Tag({ children }: { children: React.ReactNode }) {
  const c = useTheme();
  return (
    <View style={[ss.tag, { backgroundColor: c.notify }]}>
      <Text style={[ss.tagText, { color: "#ffffff" }]}>{children}</Text>
    </View>
  );
}

const ss = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 16, paddingTop: 4, paddingBottom: 8 },
  headerTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  headerTitles: { flex: 1 },
  navBar: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 40 },
  navTitles: { flex: 1 },
  navTitle: { fontSize: 20, fontWeight: "700", letterSpacing: 0.2 },
  headerActions: { flexDirection: "row", alignItems: "center", gap: 10 },
  headerAction: { height: 40, width: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  notifyDot: { position: "absolute", top: 8, right: 9, height: 9, width: 9, borderRadius: 5, borderWidth: 1.5 },
  title: { fontSize: 30, fontWeight: "800", letterSpacing: 0.2 },
  subtitle: { marginTop: 2, fontSize: 14 },
  scrollContent: { paddingBottom: 28 },
  sectionGap: { height: 12 },
  sectionHeader: { fontSize: 21, fontWeight: "700", letterSpacing: 0.2, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 },
  cell: { minHeight: 60, paddingHorizontal: 16, paddingVertical: 11, flexDirection: "row", alignItems: "center" },
  grid: { flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 4, paddingTop: 6 },
  tileWrap: { width: "25%", alignItems: "center", paddingVertical: 12, gap: 7 },
  tile: { height: 54, width: 54, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  tileDot: { position: "absolute", top: 9, right: 11, height: 9, width: 9, borderRadius: 5, borderWidth: 1.5 },
  tileLabel: { fontSize: 12, fontWeight: "500" },
  chips: { flexDirection: "row", gap: 8, paddingHorizontal: 16, paddingTop: 6, paddingBottom: 4 },
  chip: { borderRadius: 18, paddingHorizontal: 15, paddingVertical: 8 },
  chipText: { fontSize: 14, fontWeight: "600" },
  button: { borderRadius: 16, paddingHorizontal: 14, paddingVertical: 7 },
  buttonText: { fontSize: 13, fontWeight: "600" },
  tag: { borderRadius: 4, paddingHorizontal: 5, paddingVertical: 1 },
  tagText: { fontSize: 10, fontWeight: "700", letterSpacing: 0.3 },
});
