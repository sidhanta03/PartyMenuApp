import React from "react";
import { View, Text, Image, ScrollView, StyleSheet, Dimensions } from "react-native";

export default function IngredientScreen({ route, navigation }) {
  const { dish } = route.params; // Dish object from navigation

  // Mock ingredients if not provided
  const ingredients = dish.ingredients || [
    { name: "Cauliflower", quantity: "3 lt" },
    { name: "Oil", quantity: "4 l" },
    { name: "Powder", quantity: "2 cup" },
    { name: "Salt", quantity: "1 tsp" },
  ];
  

  return (
    <ScrollView style={styles.container}>
      {console.log("Rendering IngredientScreen for dish:", dish.name)}
      {/* Heading and Image Row */}
      <View style={styles.topContainer}>
        {/* Left: Heading and Description */}
        <View style={styles.textContainer}>
          <Text style={styles.headerText}>{dish.name}</Text>
          <Text style={styles.desc}>
            {dish.description || "No description available"}
          </Text>
        </View>
        {/* Right: Image */}
        <Image
          source={{
            uri: dish.category?.image || "https://via.placeholder.com/120",
          }}
          style={styles.image}
          resizeMode="cover"
          onError={(e) =>
            console.log("Image failed to load:", dish.category?.image)
          }
        />
      </View>

      {/* Ingredients */}
      <View style={styles.ingredientsContainer}>
        {console.log("Rendering Ingredients section")}
        <Text style={styles.ingredientsHeader}>Ingredients</Text>
        <Text style={styles.subHeader}>for 2 people</Text>
        <View style={styles.separator} />
        {ingredients.length > 0 ? (
          ingredients.slice(0, 4).map((item, index) => (
            <View key={index} style={styles.ingredientRow}>
              <Text style={styles.ingredientName}>{item.name}</Text>
              <Text style={styles.ingredientQuantity}>{item.quantity}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.noIngredients}>No ingredients available</Text>
        )}
      </View>
    </ScrollView>
  );
}

const { width: screenWidth } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  topContainer: {
    flexDirection: "row",
    padding: 8,
    marginTop: 16,
    marginBottom: 8, // Reduced to push ingredients upward
  },
  textContainer: {
    flex: 1,
    paddingRight: 12,
  },
  headerText: {
    fontSize: 19,
    fontWeight: "700",
    lineHeight: 18,
    color: "#1C1C1C",
    marginBottom: 8,
  },
  desc: {
    fontSize: 14,
    color: "#2E2E2E",
  },
  image: {
    width: Math.min(165, screenWidth * 0.45),
    height: 198,
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 0,
    alignSelf: "flex-start",
  },
  ingredientsContainer: {
    paddingHorizontal: 12,
    marginBottom: 12,
    marginTop: 8, // Reduced to push upward
  },
  ingredientsHeader: {
    fontSize: 19,
    fontWeight: "600",
    color: "#1C1C1C",
  },
  subHeader: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1C1C1C",
    marginBottom: 6,
    marginTop: 6,
  },
  separator: {
    borderBottomWidth: 1,
    borderColor: "#CECECE",
    marginBottom: 8,
  },
  ingredientRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    paddingRight: 17, 
  },
  ingredientName: {
    fontSize: 14,
    color: "#1C1C1C",
    flex: 1,
  },
  ingredientQuantity: {
    fontSize: 14,
    color: "#1C1C1C",
    textAlign: "right",
    flex: 1,
  },
  noIngredients: {
    fontSize: 14,
    color: "#5b5b5b",
    textAlign: "center",
    paddingLeft: 8, // Consistent spacing
  },
});