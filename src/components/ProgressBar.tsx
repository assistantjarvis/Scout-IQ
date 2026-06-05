import React from "react";
import { StyleSheet, View, Text } from "react-native";

import { colors } from "../constants/colors";

interface ProgressBarProps {
  label: string;
  value: number;
  color?: string;
}

export const ProgressBar = ({
  label,
  value,
  color = colors.accent,
}: ProgressBarProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            {
              width: `${Math.min(Math.max(value, 0), 100)}%`,
              backgroundColor: color,
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
  },
  value: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: "700",
  },
  track: {
    height: 10,
    borderRadius: 999,
    backgroundColor: colors.surfaceSoft,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 999,
  },
});
