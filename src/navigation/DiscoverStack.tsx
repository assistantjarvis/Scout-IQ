import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { colors } from "../constants/colors";
import { AthleteProfileScreen } from "../screens/AthleteProfileScreen";
import { DiscoverScreen } from "../screens/DiscoverScreen";

export type DiscoverStackParamList = {
  DiscoverHome: undefined;
  AthleteProfile: { athleteId: string };
};

const Stack = createNativeStackNavigator<DiscoverStackParamList>();

export const DiscoverStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="DiscoverHome"
        component={DiscoverScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="AthleteProfile"
        component={AthleteProfileScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
