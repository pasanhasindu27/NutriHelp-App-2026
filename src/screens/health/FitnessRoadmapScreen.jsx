import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Share,
} from "react-native";

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL || "";

export default function FitnessRoadmapScreen({ route }) {
  const form = route?.params?.form || {};
  const result = route?.params?.result || {};

  const [roadmap, setRoadmap] = useState(null);
  const [completed, setCompleted] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    generateRoadmap();
  }, []);

  const generateRoadmap = async () => {
    setLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/ai-model/medical-report/plan/generate`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ form, result }),
        }
      );

      const data = await response.json();
      setRoadmap(data);
    } catch (error) {
      setRoadmap({
        weeklyExercisePlan: [
          "Walk 20–30 minutes, 4 days per week.",
          "Do light stretching daily.",
          "Add beginner strength exercises twice per week.",
        ],
        dietaryRecommendations: [
          "Eat more vegetables, fruits, and whole grains.",
          "Reduce sugary drinks and processed food.",
          "Drink enough water daily.",
        ],
        milestones: [
          "4 weeks: Build a regular walking habit.",
          "8 weeks: Improve stamina and reduce waist measurement.",
          "12 weeks: Maintain consistent exercise and healthy eating.",
        ],
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleMilestone = (item) => {
    setCompleted((prev) =>
      prev.includes(item)
        ? prev.filter((m) => m !== item)
        : [...prev, item]
    );
  };

  const shareRoadmap = async () => {
    if (!roadmap) return;

    const message = `
NutriHelp Fitness Roadmap

Weekly Exercise Plan:
${roadmap.weeklyExercisePlan.join("\n")}

Dietary Recommendations:
${roadmap.dietaryRecommendations.join("\n")}

Milestones:
${roadmap.milestones.join("\n")}
`;

    await Share.share({ message });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1B7F3A" />
        <Text style={styles.loadingText}>Generating fitness roadmap...</Text>
      </View>
    );
  }

  if (!roadmap) {
    return null;
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Fitness Roadmap</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Weekly Exercise Plan</Text>
        {roadmap.weeklyExercisePlan.map((item, index) => (
          <Text key={index} style={styles.listText}>
            • {item}
          </Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Dietary Recommendations</Text>
        {roadmap.dietaryRecommendations.map((item, index) => (
          <Text key={index} style={styles.listText}>
            • {item}
          </Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Milestone Targets</Text>

        {roadmap.milestones.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.milestoneRow}
            onPress={() => toggleMilestone(item)}
          >
            <View
              style={[
                styles.checkbox,
                completed.includes(item) && styles.checkboxChecked,
              ]}
            >
              {completed.includes(item) && (
                <Text style={styles.checkText}>✓</Text>
              )}
            </View>

            <Text style={styles.milestoneText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={shareRoadmap}>
        <Text style={styles.buttonText}>Share Roadmap</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = {
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F8FAF8",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAF8",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1B7F3A",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#eee",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  listText: {
    fontSize: 16,
    lineHeight: 25,
    marginBottom: 6,
  },
  milestoneRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#1B7F3A",
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: "#1B7F3A",
  },
  checkText: {
    color: "#fff",
    fontWeight: "800",
  },
  milestoneText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
  button: {
    backgroundColor: "#1B7F3A",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 40,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
  },
};