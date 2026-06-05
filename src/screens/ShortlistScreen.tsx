import React, { useMemo } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { RectButton, Swipeable } from "react-native-gesture-handler";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { AthleteCard } from "../components/AthleteCard";
import { EmptyState } from "../components/EmptyState";
import { ScreenHeader } from "../components/ScreenHeader";
import { colors } from "../constants/colors";
import { DiscoverStackParamList } from "../navigation/DiscoverStack";
import { useShortlist } from "../store/shortlistStore";
import { calculateScore } from "../utils/scoreCalculator";

export const ShortlistScreen = () => {
  const { shortlist, removeAthlete, loading } = useShortlist();
  const navigation =
    useNavigation<NativeStackNavigationProp<DiscoverStackParamList>>();

  const averageScore = useMemo(() => {
    if (!shortlist.length) {
      return 0;
    }

    const total = shortlist.reduce(
      (sum, athlete) =>
        sum +
        calculateScore(
          athlete.stats.speed,
          athlete.stats.stamina,
          athlete.stats.accuracy,
        ),
      0,
    );
    return Math.round(total / shortlist.length);
  }, [shortlist]);

  const renderRightActions = (athleteId: string) => {
    return (
      <RectButton
        style={styles.deleteAction}
        onPress={() => removeAthlete(athleteId)}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </RectButton>
    );
  };

  if (!loading && shortlist.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <ScreenHeader
          title="Shortlist"
          subtitle="Saved athletes stay here across app restarts."
        />
        <EmptyState
          title="No athletes shortlisted yet."
          subtitle="Start exploring talent and save the ones who stand out."
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Shortlisted Athletes"
        subtitle="Saved athletes stay here across app restarts."
      />
      <View style={styles.headerMeta}>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{shortlist.length}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{averageScore}</Text>
            <Text style={styles.statLabel}>Average Score</Text>
          </View>
        </View>
        {loading ? (
          <View style={styles.loadingRow}>
            <ActivityIndicator color={colors.accent} />
            <Text style={styles.loadingText}>Restoring shortlist...</Text>
          </View>
        ) : null}
      </View>

      <FlatList
        data={shortlist}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        renderItem={({ item }) => (
          <Swipeable
            renderRightActions={() => renderRightActions(item.id)}
            overshootRight={false}
          >
            <AthleteCard
              athlete={item}
              onPress={() =>
                navigation.navigate("AthleteProfile", { athleteId: item.id })
              }
              shortlisted
            />
          </Swipeable>
        )}
        ListEmptyComponent={
          !loading ? (
            <EmptyState
              title="No athletes shortlisted yet."
              subtitle="Start exploring talent and save the ones who stand out."
            />
          ) : null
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
  emptyContainer: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 18,
  },
  headerMeta: {
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 14,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  statCard: {
    flex: 1,
    borderRadius: 22,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 6,
  },
  statValue: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "900",
  },
  statLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 28,
  },
  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  loadingText: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700",
  },
  deleteAction: {
    width: 90,
    marginVertical: 1,
    borderRadius: 24,
    marginLeft: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.danger,
  },
  deleteText: {
    color: "#07111f",
    fontSize: 14,
    fontWeight: "900",
  },
});
