import React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { View, StyleSheet } from "react-native";

import { colors } from "./src/constants/colors";
import { RootNavigator } from "./src/navigation/RootNavigator";
import { ShortlistProvider } from "./src/store/shortlistStore";

export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <ShortlistProvider>
          <View style={styles.appShell}>
            <StatusBar style="light" />
            <RootNavigator />
          </View>
        </ShortlistProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  appShell: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
