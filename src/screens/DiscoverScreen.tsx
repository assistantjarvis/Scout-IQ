import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { AthleteCard } from "../components/AthleteCard";
import { EmptyState } from "../components/EmptyState";
import { FilterChips } from "../components/FilterChips";
import { SearchBar } from "../components/SearchBar";
import { ScreenHeader } from "../components/ScreenHeader";
import { colors } from "../constants/colors";
import { useDebounce } from "../hooks/useDebounce";
import { DiscoverStackParamList } from "../navigation/DiscoverStack";
import athleteData from "../data/athletes.json";
import { Athlete } from "../types/athlete";
import { calculateScore } from "../utils/scoreCalculator";

const sportFilters = ["All", "Football", "Basketball", "Cricket"] as const;
const athletes = athleteData as Athlete[];

type Props = NativeStackScreenProps<DiscoverStackParamList, "DiscoverHome">;

export const DiscoverScreen = ({ navigation }: Props) => {
  const [search, setSearch] = useState("");
  const [selectedSport, setSelectedSport] =
    useState<(typeof sportFilters)[number]>("All");
  const [refreshing, setRefreshing] = useState(false);

  const debouncedSearch = useDebounce(search, 300);

  const sortedAthletes = useMemo(() => {
    return [...athletes].sort(
      (left, right) =>
        calculateScore(
          right.stats.speed,
          right.stats.stamina,
          right.stats.accuracy,
        ) -
        calculateScore(
          left.stats.speed,
          left.stats.stamina,
          left.stats.accuracy,
        ),
    );
  }, []);

  const filteredAthletes = useMemo(() => {
    const lowerSearch = debouncedSearch.trim().toLowerCase();

    return sortedAthletes.filter((athlete) => {
      const matchesSport =
        selectedSport === "All" || athlete.sport === selectedSport;
      const matchesSearch =
        lowerSearch.length === 0 ||
        athlete.name.toLowerCase().includes(lowerSearch);

      return matchesSport && matchesSearch;
    });
  }, [debouncedSearch, selectedSport, sortedAthletes]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 650));
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Discover top talent"
        subtitle="Search, filter, and shortlist athletes with a focused scouting feed."
      />

      <View style={styles.controls}>
        <SearchBar value={search} onChangeText={setSearch} />
        <FilterChips
          options={[...sportFilters]}
          selected={selectedSport}
          onChange={(value) =>
            setSelectedSport(value as (typeof sportFilters)[number])
          }
        />
      </View>

      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>
          Showing {filteredAthletes.length} athletes
        </Text>
        {refreshing ? <ActivityIndicator color={colors.accent} /> : null}
      </View>

      <FlatList
        data={filteredAthletes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AthleteCard
            athlete={item}
            onPress={() =>
              navigation.navigate("AthleteProfile", { athleteId: item.id })
            }
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 14 }} />}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.accent}
          />
        }
        ListEmptyComponent={
          <EmptyState
            title="No athletes match your filters."
            subtitle="Try a different sport or search again to uncover more talent."
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 8,
  },
  controls: {
    paddingHorizontal: 20,
    paddingTop: 18,
    gap: 12,
  },
  summaryRow: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 28,
  },
});
