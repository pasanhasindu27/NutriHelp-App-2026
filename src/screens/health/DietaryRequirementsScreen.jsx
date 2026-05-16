import React, { useEffect, useState } from "react";
import { ScrollView, View, Text, TouchableOpacity, Alert } from "react-native";
import { Checkbox, Button } from "react-native-paper";

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

const dietaryOptions = [
  "Vegetarian",
  "Vegan",
  "Gluten-Free",
  "Dairy-Free",
  "Halal",
  "Kosher",
  "Nut-Free",
  "Low-Sodium",
  "Diabetic-Friendly",
];

const allergenOptions = [
  "Peanuts",
  "Tree Nuts",
  "Milk",
  "Eggs",
  "Fish",
  "Shellfish",
  "Wheat",
  "Soy",
  "Sesame",
];

export default function DietaryRequirementsScreen() {
  const [dietary, setDietary] = useState([]);
  const [allergens, setAllergens] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPreferences();
  }, []);

  const fetchPreferences = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/user/preferences`);
      const data = await res.json();

      setDietary(data?.dietaryRequirements || []);
      setAllergens(data?.allergens || []);
    } catch (error) {
      console.log("Fetch preferences error:", error);
    }
  };

  const toggleItem = (item, list, setList) => {
    if (list.includes(item)) {
      setList(list.filter((x) => x !== item));
    } else {
      setList([...list, item]);
    }
  };

  const savePreferences = async () => {
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/user/preferences`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          dietaryRequirements: dietary,
          allergens: allergens,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to save preferences");
      }

      Alert.alert("Success", "Dietary preferences saved successfully.");
    } catch (error) {
      Alert.alert("Error", error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const renderCheckbox = (item, list, setList) => (
    <TouchableOpacity
      key={item}
      onPress={() => toggleItem(item, list, setList)}
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 8,
      }}
    >
      <Checkbox
        status={list.includes(item) ? "checked" : "unchecked"}
        onPress={() => toggleItem(item, list, setList)}
      />
      <Text style={{ fontSize: 16 }}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={{ flex: 1, padding: 20, backgroundColor: "#fff" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20 }}>
        Dietary Requirements
      </Text>

      <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 10 }}>
        Dietary Preferences
      </Text>

      {dietaryOptions.map((item) =>
        renderCheckbox(item, dietary, setDietary)
      )}

      <Text
        style={{
          fontSize: 18,
          fontWeight: "600",
          marginTop: 25,
          marginBottom: 10,
        }}
      >
        Allergens
      </Text>

      {allergenOptions.map((item) =>
        renderCheckbox(item, allergens, setAllergens)
      )}

      <Button
        mode="contained"
        loading={loading}
        onPress={savePreferences}
        style={{ marginTop: 30, marginBottom: 40 }}
      >
        Save
      </Button>
    </ScrollView>
  );
}