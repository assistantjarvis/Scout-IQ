import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

import { colors } from "../constants/colors";
import { Athlete } from "../types/athlete";
import { calculateScore } from "../utils/scoreCalculator";
import { ProgressBar } from "./ProgressBar";

interface AthleteCardProps {
  athlete: Athlete;
  onPress: () => void;
  shortlisted?: boolean;
}

const sportColors: Record<Athlete["sport"], string> = {
  Football: colors.football,
  Basketball: colors.basketball,
  Cricket: colors.cricket,
};

export const AthleteCard = ({
  athlete,
  onPress,
  shortlisted = false,
}: AthleteCardProps) => {
  const score = calculateScore(
    athlete.stats.speed,
    athlete.stats.stamina,
    athlete.stats.accuracy,
  );

  return (
    <Animated.View entering={FadeInUp.duration(280)}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      >
        <View style={styles.topRow}>
          <View style={styles.flexOne}>
            <Text style={styles.name}>{athlete.name}</Text>
            <Text style={[styles.sport, { color: sportColors[athlete.sport] }]}>
              {athlete.sport}
            </Text>
          </View>
          <View style={styles.scoreBadge}>
            <Text style={styles.scoreValue}>{score}</Text>
            <Text style={styles.scoreLabel}>Score</Text>
          </View>
        </View>

        <View style={styles.metaRow}>
          <Text style={styles.meta}>{athlete.position}</Text>
          <Text style={styles.meta}>Age {athlete.age}</Text>
        </View>

        <View style={styles.statsBlock}>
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

        {shortlisted ? (
          <Text style={styles.shortlisted}>Shortlisted</Text>
        ) : null}
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 18,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 14,
  },
  pressed: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }],
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  flexOne: {
    flex: 1,
  },
  name: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "800",
  },
  sport: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  scoreBadge: {
    minWidth: 72,
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: colors.surfaceElevated,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  scoreValue: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "900",
  },
  scoreLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  meta: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: "600",
  },
  statsBlock: {
    gap: 12,
  },
  shortlisted: {
    color: colors.success,
    fontSize: 13,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
});
