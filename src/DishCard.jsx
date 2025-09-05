import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function DishCard({ dish, onToggleSelect, onPressIngredient }) {
  const [expanded, setExpanded] = useState(false);
  const isVeg = dish.type === "VEG";

  return (
    <View style={styles.card}>
      {/* Left: text */}
      <View style={styles.left}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>{dish.name}</Text>
          <Text style={styles.dot}>{isVeg ? "🟢" : "🔴"}</Text>
        </View>

        {/* Always show description */}
        <Text style={styles.desc}>{dish.description}</Text>

        {/* Toggle only the label */}
        {dish.description && (
          <TouchableOpacity onPress={() => setExpanded(!expanded)}>
            <Text style={styles.readMore}>
              {expanded ? "Read less" : "Read more"}
            </Text>
          </TouchableOpacity>
        )}

        {/* Ingredient link */}
        <TouchableOpacity onPress={onPressIngredient} activeOpacity={0.7}>
          <Text style={styles.ingredient}>🍲 Ingredient</Text>
        </TouchableOpacity>
      </View>

      {/* Right: image + Add button overlay */}
      <View style={styles.right}>
        <Image
          source={{ 
          uri: dish.category?.image || "https://via.placeholder.com/120" 
         }}
        style={styles.image}
        resizeMode="cover"
       onError={(e) => console.log('Image failed to load:', dish.category?.image)}
       />
        <TouchableOpacity style={styles.addBtn} onPress={onToggleSelect}>
          <Text style={[styles.addText, dish.selected && styles.removeText]}>
            {dish.selected ? "Remove" : "Add +"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#fff",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  left: { flex: 1, paddingRight: 10 },
  titleRow: { flexDirection: "row", alignItems: "center" },
  title: { fontSize: 16, fontWeight: "700", marginRight: 6 },
  dot: { fontSize: 12 },
  desc: { color: "#5b5b5b", marginTop: 4 },
  readMore: {
    color: "#1a73e8",
    marginTop: 2,
    fontWeight: "600",
  },
  ingredient: { color: "#ff7a2f", fontWeight: "600", marginTop: 8 },
  right: { width: 110, alignItems: "center", justifyContent: "center" },
  image: { width: 100, height: 100, borderRadius: 12 },
  addBtn: {
    position: "absolute",
    bottom: -8,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#28a745",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  addText: { color: "#28a745", fontWeight: "700" },
  removeText: { color: "#c62828" },
});
