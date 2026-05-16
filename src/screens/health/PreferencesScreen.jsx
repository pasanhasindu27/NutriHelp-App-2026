import React, { useEffect, useState } from "react";
import { ScrollView, View, Text, Switch, TouchableOpacity } from "react-native";
import { Checkbox } from "react-native-paper";

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

const complexityOptions = ["Simple", "Moderate", "Complex"];

export default function PreferencesScreen() {
  const [mealReminders, setMealReminders] = useState(false);
  const [healthNews, setHealthNews] = useState(false);
  const [weeklyMealPlanEmail, setWeeklyMealPlanEmail] = useState(false);
  const [cuisines, setCuisines] = useState([]);
  const [selectedCuisines, setSelectedCuisines] = useState([]);
  const [mealComplexity, setMealComplexity] = useState("Simple");
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    fetchPreferences();
    fetchCuisines();
  }, []);

  const fetchPreferences = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/user/preferences`);
      const data = await res.json();

      setMealReminders(data?.mealReminders || false);
      setHealthNews(data?.healthNews || false);
      setWeeklyMealPlanEmail(data?.weeklyMealPlanEmail || false);
      setSelectedCuisines(data?.cuisinePreferences || []);
      setMealComplexity(data?.mealComplexity || "Simple");
    } catch (error) {
      console.log("Fetch preferences error:", error);
    }
  };

  const fetchCuisines = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/fooddata/cuisines`);
      const data = await res.json();

      setCuisines(Array.isArray(data) ? data : data?.cuisines || []);
    } catch (error) {
      console.log("Fetch cuisines error:", error);
    }
  };

  const autoSave = async (updatedData) => {
    try {
      await fetch(`${API_BASE_URL}/api/user/preferences`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      });

      setSavedMessage("Saved");
      setTimeout(() => setSavedMessage(""), 1500);
    } catch (error) {
      console.log("Auto-save error:", error);
    }
  };

  const toggleCuisine = (item) => {
    let updated;

    if (selectedCuisines.includes(item)) {
      updated = selectedCuisines.filter((x) => x !== item);
    } else {
      updated = [...selectedCuisines, item];
    }

    setSelectedCuisines(updated);
    autoSave({ cuisinePreferences: updated });
  };

  const updateToggle = (key, value) => {
    if (key === "mealReminders") setMealReminders(value);
    if (key === "healthNews") setHealthNews(value);
    if (key === "weeklyMealPlanEmail") setWeeklyMealPlanEmail(value);

    autoSave({ [key]: value });
  };

  const updateComplexity = (value) => {
    setMealComplexity(value);
    autoSave({ mealComplexity: value });
  };

  return (
    <ScrollView style={{ flex: 1, padding: 20, backgroundColor: "#fff" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20 }}>
        Preferences
      </Text>

      {savedMessage ? (
        <Text style={{ color: "green", marginBottom: 15 }}>{savedMessage}</Text>
      ) : null}

      <View style={{ marginBottom: 20 }}>
        <View style={styles.row}>
          <Text style={styles.label}>Meal Reminders</Text>
          <Switch
            value={mealReminders}
            onValueChange={(value) => updateToggle("mealReminders", value)}
          />
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Health News Notifications</Text>
          <Switch
            value={healthNews}
            onValueChange={(value) => updateToggle("healthNews", value)}
          />
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Weekly Meal Plan Email</Text>
          <Switch
            value={weeklyMealPlanEmail}
            onValueChange={(value) =>
              updateToggle("weeklyMealPlanEmail", value)
            }
          />
        </View>
      </View>

      <Text style={styles.sectionTitle}>Cuisine Preferences</Text>

      {cuisines.map((item) => (
        <TouchableOpacity
          key={item}
          onPress={() => toggleCuisine(item)}
          style={styles.checkboxRow}
        >
          <Checkbox
            status={selectedCuisines.includes(item) ? "checked" : "unchecked"}
            onPress={() => toggleCuisine(item)}
          />
          <Text style={{ fontSize: 16 }}>{item}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.sectionTitle}>Meal Complexity</Text>

      {complexityOptions.map((item) => (
        <TouchableOpacity
          key={item}
          onPress={() => updateComplexity(item)}
          style={styles.optionButton}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: mealComplexity === item ? "bold" : "normal",
              color: mealComplexity === item ? "#1b7f3a" : "#333",
            }}
          >
            {mealComplexity === item ? "✓ " : ""}
            {item}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = {
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  label: {
    fontSize: 16,
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 25,
    marginBottom: 10,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  optionButton: {
    padding: 14,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginBottom: 10,
  },
};