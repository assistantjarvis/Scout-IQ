import React, { useMemo } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { ScreenHeader } from "../components/ScreenHeader";
import { colors } from "../constants/colors";
import { DiscoverStackParamList } from "../navigation/DiscoverStack";
import { calculateScore } from "../utils/scoreCalculator";
import { ProgressBar } from "../components/ProgressBar";
import { useShortlist } from "../store/shortlistStore";
import athleteData from "../data/athletes.json";
import { Athlete } from "../types/athlete";

type Props = NativeStackScreenProps<DiscoverStackParamList, "AthleteProfile">;

const athletes = athleteData as Athlete[];

export const AthleteProfileScreen = ({ route, navigation }: Props) => {
  const athlete = useMemo(
    () => athletes.find((item) => item.id === route.params.athleteId),
    [route.params.athleteId],
  );
  const { addAthlete, removeAthlete, isShortlisted } = useShortlist();

  if (!athlete) {
    return (
      <View style={styles.missingState}>
        <Text style={styles.missingTitle}>Athlete not found</Text>
        <Text style={styles.missingSubtitle}>
          The selected athlete is no longer available in the feed.
        </Text>
      </View>
    );
  }

  const score = calculateScore(
    athlete.stats.speed,
    athlete.stats.stamina,
    athlete.stats.accuracy,
  );
  const shortlisted = isShortlisted(athlete.id);

  const toggleShortlist = () => {
    if (shortlisted) {
      removeAthlete(athlete.id);
      return;
    }
    addAthlete(athlete);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <ScreenHeader
        kicker={athlete.sport}
        title={athlete.name}
        subtitle={`${athlete.position} · Age ${athlete.age}`}
        onBackPress={() => navigation.goBack()}
      />

      <View style={styles.hero}>
        <View style={styles.scoreCard}>
          <Text style={styles.scoreLabel}>Readiness Score</Text>
          <Text style={styles.scoreValue}>{score}</Text>
          <Text style={styles.scoreNote}>
            Based on speed, stamina, and accuracy
          </Text>
        </View>

        <Pressable
          onPress={toggleShortlist}
          style={({ pressed }) => [
            styles.actionButton,
            pressed && styles.actionPressed,
            shortlisted && styles.actionSelected,
          ]}
        >
          <Text style={styles.actionText}>
            {shortlisted ? "Remove from shortlist" : "Add to shortlist"}
          </Text>
        </Pressable>
      </View>

      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Core Attributes</Text>
        <View style={styles.progressStack}>
          <ProgressBar
            label="Speed"
            value={athlete.stats.speed}
            color={colors.accent}
          />
          <ProgressBar
            label="Stamina"
            value={athlete.stats.stamina}
            color={colors.success}
          />
          <ProgressBar
            label="Accuracy"
            value={athlete.stats.accuracy}
            color={colors.accentWarm}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: 20,
    gap: 16,
  },
  hero: {
    marginHorizontal: 20,
    borderRadius: 28,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    gap: 10,
  },
  scoreCard: {
    borderRadius: 22,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    gap: 6,
  },
  scoreLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  scoreValue: {
    color: colors.text,
    fontSize: 44,
    fontWeight: "900",
  },
  scoreNote: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
  },
  actionButton: {
    marginTop: 6,
    borderRadius: 16,
    backgroundColor: colors.accent,
    alignItems: "center",
    paddingVertical: 14,
  },
  actionPressed: {
    opacity: 0.9,
  },
  actionSelected: {
    backgroundColor: colors.success,
  },
  actionText: {
    color: "#07111f",
    fontSize: 15,
    fontWeight: "900",
  },
  panel: {
    marginHorizontal: 20,
    borderRadius: 28,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    gap: 14,
  },
  panelTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "800",
  },
  progressStack: {
    gap: 14,
  },
  missingState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
    padding: 24,
    gap: 8,
  },
  missingTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "800",
  },
  missingSubtitle: {
    color: colors.muted,
    fontSize: 14,
    textAlign: "center",
  },
});
