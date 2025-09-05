// IngredientScreen.jsx
import React from "react";
import { View, Text, Image, ScrollView, StyleSheet } from "react-native";

export default function IngredientScreen({ route, navigation }) {
  const { dish } = route.params; // Dish name from original source

  // Mock ingredients
  const ingredients = [
    { name: "Butter", quantity: "2 tbsp" },
    { name: "Tomatoes", quantity: "3 pcs" },
    { name: "Cream", quantity: "4 tbsp" },
    { name: "Spices Mix", quantity: "1 tsp" },
  ];

  // Mock recipe steps
  const recipeSteps = [
    "Heat butter in a pan.",
    "Add chopped tomatoes and cook until soft.",
    "Add spices mix and cook for 2 mins.",
    "Add cream and simmer for 5 mins.",
    "Serve hot with roti or rice.",
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{dish.name} 🍲</Text>
      <Text style={styles.sectionTitle}>Ingredients for 2 people</Text>
      {ingredients.map((ing, index) => (
        <View key={index} style={styles.ingredientRow}>
          <Image
            source={{ uri: "https://media.istockphoto.com/id/1085157258/photo/malai-or-achari-paneer-in-a-gravy-made-using-red-gravy-and-green-capsicum-served-in-a-bowl.jpg?s=612x612&w=0&k=20&c=QQPZe4SUWDX-9S9pgkU3XSTwbTR1uOsJ-SUGKUnz9L0=" }}
            style={styles.ingredientImage}
          />
          <View style={styles.ingredientInfo}>
            <Text style={styles.ingredientName}>{ing.name}</Text>
            <Text style={styles.ingredientQuantity}>{ing.quantity}</Text>
          </View>
        </View>
      ))}

      <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Recipe Steps</Text>
      {recipeSteps.map((step, index) => (
        <View key={index} style={styles.stepRow}>
          <Text style={styles.stepNumber}>{index + 1}.</Text>
          <Text style={styles.stepText}>{step}</Text>
        </View>
      ))}

      <Text
        style={styles.backBtn}
        onPress={() => navigation.goBack()}
      >
        ← Back to Menu
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 16, color: "#1a73e8" },
  sectionTitle: { fontSize: 18, fontWeight: "600", marginBottom: 12, color: "#333" },
  ingredientRow: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  ingredientImage: { width: 60, height: 60, borderRadius: 12, marginRight: 12 },
  ingredientInfo: { flex: 1 },
  ingredientName: { fontSize: 16, fontWeight: "600", color: "#000" },
  ingredientQuantity: { fontSize: 14, color: "#555", marginTop: 2 },
  stepRow: { flexDirection: "row", marginBottom: 10, alignItems: "flex-start" },
  stepNumber: { fontSize: 16, fontWeight: "700", width: 20 },
  stepText: { fontSize: 16, flex: 1, color: "#444" },
  backBtn: {
    marginTop: 30,
    fontSize: 16,
    fontWeight: "700",
    color: "#1a73e8",
  },
});
