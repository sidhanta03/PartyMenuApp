import React, { useState, useEffect } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  TextInput,
  Text,
  TouchableOpacity,
} from "react-native";
import DishCard from "./DishCard";
import data from "./data.json";

export default function MenuScreen({ navigation }) {
  const [dishes, setDishes] = useState(
    data.map((d) => ({ ...d, selected: false }))
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredDishes, setFilteredDishes] = useState(dishes);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [vegNonVegFilter, setVegNonVegFilter] = useState(""); // "", "VEG", "NONVEG"

  const categories = ["STARTERS", "MAIN COURSE", "DESSERT", "SIDES"];

  const toggleSelect = (id) => {
    setDishes((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, selected: !d.selected } : d
      )
    );
  };

  const getSelectedCount = (category) =>
    dishes.filter((d) => d.mealType === category && d.selected).length;

  const totalSelected = dishes.filter((d) => d.selected).length;

  useEffect(() => {
    let results = dishes;

    if (searchQuery) {
      results = results.filter((d) =>
        d.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory) {
      results = results.filter((d) => d.mealType === selectedCategory);
    }

    if (vegNonVegFilter) {
      results = results.filter((d) => d.type === vegNonVegFilter);
    }

    setFilteredDishes(results);
  }, [searchQuery, selectedCategory, vegNonVegFilter, dishes]);

  return (
    <View style={styles.container}>
      {/* Search Box */}
      <TextInput
        style={styles.searchBox}
        placeholder="Search dishes..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      {/* Category Buttons */}
      <View style={styles.categoriesContainer}>
        {categories.map((cat) => {
          const count = getSelectedCount(cat);
          const isSelected = selectedCategory === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryBtn,
                isSelected && styles.categorySelected,
              ]}
              onPress={() =>
                setSelectedCategory(isSelected ? "" : cat)
              }
            >
              <Text
                style={[
                  styles.categoryText,
                  isSelected && styles.categoryTextSelected,
                ]}
              >
                {cat}
              </Text>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>{count}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Veg / Non-Veg Toggle */}
      <View style={styles.toggleContainer}>
        {["VEG", "NONVEG"].map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.toggleBtn,
              vegNonVegFilter === type && styles.toggleSelected,
            ]}
            onPress={() =>
              setVegNonVegFilter(
                vegNonVegFilter === type ? "" : type
              )
            }
          >
            <Text
              style={
                vegNonVegFilter === type
                  ? styles.toggleTextSelected
                  : styles.toggleText
              }
            >
              {type === "VEG" ? "VEG" : "NON-VEG"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Dish List */}
      {filteredDishes.length === 0 ? (
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFound}>Not Found</Text>
        </View>
      ) : (
        <FlatList
          data={filteredDishes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <DishCard
              dish={item}
              onToggleSelect={() => toggleSelect(item.id)}
              onPressIngredient={() => navigation.navigate("Ingredient", { dish: item })}
            />
          )}
          contentContainerStyle={styles.list}
          extraData={dishes}
        />
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Total dish selected : {totalSelected}
        </Text>
        <TouchableOpacity
          style={styles.continueBtn}
          onPress={() => console.log("Continue pressed")}
        >
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#fff", flex: 1 },

  // Search Box
  searchBox: {
    margin: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    fontSize: 14,
  },

  // Category Buttons
  categoriesContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  categoryBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#f5f5f5",
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#ddd",
    marginRight: 10,
    minWidth: 110,
  },
  categorySelected: {
    backgroundColor: "#e0f2ff",
    borderColor: "#1a73e8",
  },
  categoryText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#555",
    flexShrink: 1,
  },
  categoryTextSelected: { color: "#1a73e8" },
  countBadge: {
    backgroundColor: "#1a73e8",
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 2,
    marginLeft: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  countText: { color: "#fff", fontSize: 11, fontWeight: "700" },

  // Veg / Non-Veg Toggle
  toggleContainer: {
    flexDirection: "row",
    justifyContent: "flex-start",
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  toggleBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#f5f5f5",
    marginRight: 10,
  },
  toggleSelected: {
    backgroundColor: "#e0f2ff",
    borderColor: "#1a73e8",
  },
  toggleText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#555",
    flexShrink: 1,
  },
  toggleTextSelected: { color: "#1a73e8" },

  // Dish List
  list: { padding: 12 },
  notFoundContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40,
  },
  notFound: { fontSize: 16, color: "#888", textAlign: "center" },

  // Footer
  footer: {
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: "#1C1C1C33",
    gap: 8,
    backgroundColor: "#fff",
  },
  footerText: { fontSize: 15, fontWeight: "600", color: "#333" },
  continueBtn: {
    backgroundColor: "#000",
    paddingHorizontal: 145,
    paddingVertical: 10,
    borderRadius: 10,
  },
  continueText: { color: "#FFFFFF", fontSize: 17, fontWeight: "700" },
});
