import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL || "";

export default function SymptomAssessmentScreen() {
  const [step, setStep] = useState(1);
  const [symptoms, setSymptoms] = useState([]);
  const [frequency, setFrequency] = useState("");
  const [severity, setSeverity] = useState("");
  const [dietContext, setDietContext] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const symptomOptions = [
    "Fatigue",
    "Headache",
    "Nausea",
    "Dizziness",
    "Bloating",
  ];

  const frequencyOptions = [
    "Rarely",
    "Sometimes",
    "Often",
    "Daily",
  ];

  const severityOptions = [
    "Mild",
    "Moderate",
    "Severe",
  ];

  const dietOptions = [
    "Healthy diet",
    "High sugar diet",
    "High fat diet",
    "Irregular meals",
  ];

  const toggleSymptom = (item) => {
    setSymptoms((prev) =>
      prev.includes(item)
        ? prev.filter((s) => s !== item)
        : [...prev, item]
    );
  };

  const nextStep = () => {
    if (step === 1 && symptoms.length === 0) {
      Alert.alert("Validation", "Please select symptoms.");
      return;
    }

    if (step === 2 && (!frequency || !severity)) {
      Alert.alert(
        "Validation",
        "Please select frequency and severity."
      );
      return;
    }

    setStep(step + 1);
  };

  const submitAssessment = async () => {
    if (!dietContext) {
      Alert.alert("Validation", "Please select dietary context.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/user/symptom-assessment`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            symptoms,
            frequency,
            severity,
            dietContext,
          }),
        }
      );

      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({
        recommendation:
          "Monitor your symptoms, stay hydrated, maintain a balanced diet, and seek medical advice if symptoms continue.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1B7F3A" />
        <Text style={styles.loadingText}>
          Processing assessment...
        </Text>
      </View>
    );
  }

  if (result) {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Assessment Results</Text>

          <Text style={styles.resultText}>
            {result.recommendation ||
              result.message ||
              "Assessment completed successfully."}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Symptom Assessment</Text>

        <Text style={styles.stepText}>
          Step {step} of 3
        </Text>

        {step === 1 && (
          <>
            <Text style={styles.sectionTitle}>
              Select Symptoms
            </Text>

            {symptomOptions.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.optionButton,
                  symptoms.includes(item) &&
                    styles.selectedButton,
                ]}
                onPress={() => toggleSymptom(item)}
              >
                <Text style={styles.optionText}>
                  {symptoms.includes(item) ? "✓ " : ""}
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </>
        )}

        {step === 2 && (
          <>
            <Text style={styles.sectionTitle}>
              Frequency
            </Text>

            {frequencyOptions.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.optionButton,
                  frequency === item &&
                    styles.selectedButton,
                ]}
                onPress={() => setFrequency(item)}
              >
                <Text style={styles.optionText}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}

            <Text style={styles.sectionTitle}>
              Severity
            </Text>

            {severityOptions.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.optionButton,
                  severity === item &&
                    styles.selectedButton,
                ]}
                onPress={() => setSeverity(item)}
              >
                <Text style={styles.optionText}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </>
        )}

        {step === 3 && (
          <>
            <Text style={styles.sectionTitle}>
              Dietary Context
            </Text>

            {dietOptions.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.optionButton,
                  dietContext === item &&
                    styles.selectedButton,
                ]}
                onPress={() => setDietContext(item)}
              >
                <Text style={styles.optionText}>
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </>
        )}

        <View style={styles.buttonRow}>
          {step > 1 && (
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => setStep(step - 1)}
            >
              <Text style={styles.secondaryButtonText}>
                Back
              </Text>
            </TouchableOpacity>
          )}

          {step < 3 ? (
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={nextStep}
            >
              <Text style={styles.primaryButtonText}>
                Next
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={submitAssessment}
            >
              <Text style={styles.primaryButtonText}>
                Submit
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: "#F6FAF6",
    padding: 20,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F6FAF6",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 22,
    marginBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1B7F3A",
    marginBottom: 12,
  },
  stepText: {
    fontSize: 16,
    marginBottom: 20,
    color: "#555",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
    marginTop: 10,
  },
  optionButton: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  selectedButton: {
    borderColor: "#1B7F3A",
    backgroundColor: "#E9F7EE",
  },
  optionText: {
    fontSize: 16,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: "#1B7F3A",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  secondaryButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#1B7F3A",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#1B7F3A",
    fontWeight: "700",
    fontSize: 16,
  },
  resultText: {
    fontSize: 17,
    lineHeight: 28,
    color: "#333",
  },
};