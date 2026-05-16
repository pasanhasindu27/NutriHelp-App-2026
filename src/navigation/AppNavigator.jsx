import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import {
  ActivityIndicator,
  Text,
  View,
  useColorScheme,
} from "react-native";

import { UserProvider, useUser } from "../context/UserContext";

import AuthStack from "./AuthStack";
import MainTabs from "./MainTabs";

/* NEW HEALTH SCREENS */
import SymptomAssessmentScreen from "../screens/health/SymptomAssessmentScreen";
import ObesitySurveyScreen from "../screens/health/ObesitySurveyScreen";
import ObesitySurveyResultScreen from "../screens/health/ObesitySurveyResultScreen";
import FitnessRoadmapScreen from "../screens/health/FitnessRoadmapScreen";

const Stack = createNativeStackNavigator();

function AuthGateSplash() {
  return (
    <View className="flex-1 items-center justify-center bg-white dark:bg-[#0B1220]">
      <Text className="mb-4 text-3xl font-bold text-[#047857]">
        NutriHelp
      </Text>
      <ActivityIndicator size="large" color="#047857" />
    </View>
  );
}

function AppStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MainTabs"
        component={MainTabs}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="SymptomAssessment"
        component={SymptomAssessmentScreen}
        options={{ title: "Symptom Assessment" }}
      />

      <Stack.Screen
        name="ObesitySurvey"
        component={ObesitySurveyScreen}
        options={{ title: "Obesity Survey" }}
      />

      <Stack.Screen
        name="ObesitySurveyResult"
        component={ObesitySurveyResultScreen}
        options={{ title: "Survey Result" }}
      />

      <Stack.Screen
        name="FitnessRoadmap"
        component={FitnessRoadmapScreen}
        options={{ title: "Fitness Roadmap" }}
      />
    </Stack.Navigator>
  );
}

function RootNavigator() {
  const { loading, isAuthenticated } = useUser();

  if (loading) {
    return <AuthGateSplash />;
  }

  return isAuthenticated ? <AppStack /> : <AuthStack />;
}

export default function AppNavigator() {
  const colorScheme = useColorScheme();
  const navTheme = colorScheme === "dark" ? DarkTheme : DefaultTheme;

  return (
    <UserProvider>
      <NavigationContainer theme={navTheme}>
        <RootNavigator />
        <StatusBar style={colorScheme === "dark" ? "light" : "auto"} />
      </NavigationContainer>
    </UserProvider>
  );
}