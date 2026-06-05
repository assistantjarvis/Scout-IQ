import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { colors } from "../constants/colors";

type ScreenHeaderProps = {
  kicker?: string;
  title: string;
  subtitle?: string;
  onBackPress?: () => void;
  backLabel?: string;
};

export const ScreenHeader = ({
  kicker = "Scout IQ",
  title,
  subtitle,
  onBackPress,
  backLabel = "Back",
}: ScreenHeaderProps) => {
  return (
    <View style={styles.container}>
      {onBackPress ? (
        <Pressable
          onPress={onBackPress}
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.pressed,
          ]}
        >
          <MaterialCommunityIcons
            name="chevron-left"
            size={22}
            color={colors.text}
          />
          <Text style={styles.backLabel}>{backLabel}</Text>
        </Pressable>
      ) : null}

      <Text style={styles.kicker}>{kicker}</Text>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 8,
  },
  backButton: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    borderRadius: 999,
    paddingRight: 8,
    paddingVertical: 4,
    backgroundColor: "transparent",
  },
  pressed: {
    opacity: 0.72,
  },
  backLabel: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "700",
  },
  kicker: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1.4,
  },
  title: {
    color: colors.text,
    fontSize: 30,
    fontWeight: "900",
    lineHeight: 36,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
});
