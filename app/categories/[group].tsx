import { useLocalSearchParams, router } from "expo-router";
import { Grid, Screen } from "@/components/Screen";
import { categoryGroups } from "@/components/categories";

export default function AllCategoriesScreen() {
  const { group } = useLocalSearchParams<{ group: string }>();
  const data = categoryGroups[group ?? ""] ?? { title: "Alle Kategorien", items: [] };

  return (
    <Screen title={data.title} subtitle="Alles auf einen Blick" onBack={() => router.back()}>
      <Grid items={data.items} />
    </Screen>
  );
}
