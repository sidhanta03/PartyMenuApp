import React, { useState, useEffect } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  TextInput,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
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
    setDishes((prev) => {
      const newDishes = prev.map((d) =>
        d.id === id ? { ...d, selected: !d.selected } : d
      );
      return newDishes;
    });
  };

  const getSelectedCount = (category) =>
    dishes.filter((d) => d.mealType === category && d.selected).length;

  const totalSelected = dishes.filter((d) => d.selected).length;

  const clearSelections = () => {
    setDishes(dishes.map((d) => ({ ...d, selected: false })));
  };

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
      {/* Main Content */}
      <View style={styles.content}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}
            >
              <Image
                source={require("../src/img/back_arrow.png")}
                style={styles.icon}
              />
            </TouchableOpacity>
            <TextInput
              style={styles.searchBox}
              placeholder="Search dish for your party......"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <TouchableOpacity style={styles.searchButton}>
              <Image
                source={require("../src/img/search.png")}
                style={styles.icon1}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories */}
        <View style={styles.categoryContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContent}
          >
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
                  onPress={() => setSelectedCategory(isSelected ? "" : cat)}
                >
                  <View style={styles.categoryContent}>
                    <Text
                      style={[
                        styles.categoryText,
                        isSelected && styles.categoryTextSelected,
                      ]}
                    >
                      {cat}
                    </Text>
                    {count > 0 && (
                      <View style={styles.countBadge}>
                        <Text style={styles.countText}>{count}</Text>
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Veg/Non-Veg Toggle */}
        <View style={styles.toggleContainer}>
          <Text style={styles.toggleLabel}>
            {selectedCategory
              ? `${selectedCategory} Selected (${getSelectedCount(
                  selectedCategory
                )})`
              : `Categories Selected (${totalSelected})`}
          </Text>
          <View style={styles.toggleButtons}>
            {["VEG", "NONVEG"].map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.toggleBtn,
                  vegNonVegFilter === type && [
                    styles.toggleSelected,
                    { backgroundColor: type === "VEG" ? "#4CAF50" : "#FF5252" },
                  ],
                ]}
                onPress={() =>
                  setVegNonVegFilter(vegNonVegFilter === type ? "" : type)
                }
              >
                <View
                  style={[
                    styles.toggleCircle,
                    vegNonVegFilter === type && styles.toggleCircleActive,
                  ]}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Clear Selections */}
        {totalSelected > 0 && (
          <View style={styles.clearContainer}>
            <TouchableOpacity
              style={styles.clearBtn}
              onPress={clearSelections}
            >
              <Text style={styles.clearText}>Clear All Selections</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Dish List */}
        {filteredDishes.length === 0 ? (
          <View style={styles.notFoundContainer}>
            <Text style={styles.notFound}>
              {searchQuery || selectedCategory || vegNonVegFilter
                ? "No dishes match your filters"
                : "No dishes available"}
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredDishes}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <DishCard
                dish={item}
                onToggleSelect={() => toggleSelect(item.id)}
                onPressIngredient={() =>
                  navigation.navigate("Ingredient", { dish: item })
                }
              />
            )}
            contentContainerStyle={styles.list}
          />
        )}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Total Dish Selected: {totalSelected}
        </Text>
        <TouchableOpacity
          style={styles.continueBtn}
          onPress={() =>
            totalSelected > 0
              ? navigation.navigate("Checkout", {
                  selectedDishes: dishes.filter((d) => d.selected),
                })
              : alert("Please select at least one dish")
          }
        >
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: { flex: 1 },
  // Search
  searchContainer: {
    margin: 8,
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
  },
  searchInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    backgroundColor: "#fff",
    height: 48,
    paddingHorizontal: 8,
  },
  backButton: {
    padding: 8,
  },
  searchButton: {
    padding: 8,
  },
  searchBox: {
    flex: 1,
    fontSize: 14,
    paddingHorizontal: 4,
  },
  icon: {
    width: 18,
    height: 18,
    resizeMode: "contain", 
  },
   icon1: {
    width: 26,
    height: 26,
    resizeMode: "contain", 
  },
  // Categories
  categoryContainer: { marginBottom: 4 },
  categoriesContent: { paddingHorizontal: 8 },
  categoryBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ADADAD",
    marginRight: 8,
    minWidth: 90,
    alignItems: "center",
  },
  categorySelected: { backgroundColor: "#FF941A", borderColor: "#FF941A" },
  categoryContent: { flexDirection: "row", alignItems: "center" },
  categoryText: { fontSize: 12, fontWeight: "600", color: "#1C1C1C" },
  categoryTextSelected: { color: "#fff" },
  countBadge: {
    backgroundColor: "#FF941A",
    borderRadius: 10,
    paddingHorizontal: 5,
    marginLeft: 4,
  },
  countText: { color: "#fff", fontSize: 10, fontWeight: "700" },
  // Toggle
  toggleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    margin: 8,
    padding: 8,
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
  },
  toggleLabel: { fontSize: 14, fontWeight: "700" },
  toggleButtons: { flexDirection: "row" },
  toggleBtn: {
    width: 40,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: "#ccc",
    marginLeft: 8,
    justifyContent: "center",
    alignItems: "flex-start",
    backgroundColor: "#fff",
  },
  toggleCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#ccc",
    marginLeft: 2,
  },
  toggleCircleActive: { backgroundColor: "#fff", marginLeft: 20 },
  // Clear
  clearContainer: { marginHorizontal: 8, marginBottom: 4 },
  clearBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  clearText: { color: "#c62828", fontSize: 12, fontWeight: "600" },
  // List
  list: {
    paddingHorizontal: 8,
    paddingVertical: 12,
    paddingBottom: 120,
  },
  notFoundContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  notFound: { fontSize: 14, color: "#888" },
  // Footer
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 12,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  footerText: { fontSize: 16, fontWeight: "600", marginBottom: 6 },
  continueBtn: {
    backgroundColor: "#000",
    paddingHorizontal: 149,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: "center",
  },
  continueText: { color: "#fff", fontSize: 17, fontWeight: "700" },
});