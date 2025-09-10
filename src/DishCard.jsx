import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  Dimensions,
} from "react-native";

// Import local images
import GreenDot from "../src/img/veg.png";
import RedDot from "../src/img/jpegR.jpg";
import IngredientIcon from "../src/img/Group.png";

export default function DishCard({ dish, onToggleSelect, onPressIngredient }) {
  const [expanded, setExpanded] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const isVeg = dish.type === "VEG";

  const renderModal = () => (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isModalVisible}
      onRequestClose={() => setIsModalVisible(false)}
    >
      <TouchableOpacity
        style={styles.modalBackdrop}
        activeOpacity={1}
        onPress={() => setIsModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          {console.log("Rendering Modal for dish:", dish.name)}
          {/* Image */}
          <Image
            source={{
              uri: dish.category?.image || "https://via.placeholder.com/120",
            }}
            style={styles.modalImage}
            resizeMode="cover"
            onError={(e) =>
              console.log("Modal Image failed to load:", dish.category?.image)
            }
          />
          {/* Name and Button */}
          <View style={styles.modalNameRow}>
            <Text style={styles.modalName}>{dish.name}</Text>
            <TouchableOpacity style={styles.modalAddBtn} onPress={onToggleSelect}>
              <Text
                style={[
                  styles.modalAddText,
                  dish.selected && styles.modalRemoveText,
                ]}
              >
                {dish.selected ? "Remove" : "Add +"}
              </Text>
            </TouchableOpacity>
          </View>
          {/* Description */}
          <ScrollView style={styles.modalDescContainer}>
            <Text
              style={styles.modalDesc}
              numberOfLines={expanded ? undefined : 2}
              ellipsizeMode="tail"
            >
              {dish.description}
            </Text>
            {dish.description && (
              <TouchableOpacity
                onPress={() => {
                  console.log("Toggling expanded in modal:", !expanded);
                  setExpanded(!expanded);
                }}
              >
                <Text style={styles.modalReadMore}>
                  {expanded ? "Read less" : "Read more"}
                </Text>
              </TouchableOpacity>
            )}
          </ScrollView>
          {/* Ingredient Link */}
          <TouchableOpacity
            onPress={() => {
              console.log("Navigating to Ingredient from modal:", dish.name);
              onPressIngredient();
            }}
            activeOpacity={0.7}
          >
            <View style={styles.ingredientRow}>
              <Image
                source={IngredientIcon}
                style={styles.ingredientIcon}
              />
              <Text style={styles.modalIngredient}>Ingredient</Text>
            </View>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );

  return (
    <View style={styles.card}>
      {renderModal()}
      <TouchableOpacity
        style={styles.cardTouchable}
        onPress={() => setIsModalVisible(true)}
        activeOpacity={0.7}
      >
        {/* Left: text */}
        <View style={styles.left}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{dish.name}</Text>
            <Image
              source={isVeg ? GreenDot : RedDot}
              style={styles.vegNonVegIcon}
            />
          </View>

          {/* Description with truncation */}
          <Text
            style={styles.desc}
            numberOfLines={expanded ? undefined : 2}
            ellipsizeMode="tail"
          >
            {dish.description}
          </Text>

          {/* Toggle only the label */}
          {dish.description && (
            <TouchableOpacity
              onPress={() => {
                console.log("Toggling expanded in card:", !expanded);
                setExpanded(!expanded);
              }}
            >
              <Text style={styles.readMore}>
                {expanded ? "Read less" : "Read more"}
              </Text>
            </TouchableOpacity>
          )}

          {/* Ingredient link */}
          <TouchableOpacity
            onPress={() => {
              console.log("Navigating to Ingredient from card:", dish.name);
              onPressIngredient();
            }}
            activeOpacity={0.7}
          >
            <View style={styles.ingredientRow}>
              <Image
                source={IngredientIcon}
                style={styles.ingredientIcon}
              />
              <Text style={styles.ingredient}>Ingredient</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Right: image + Add button overlay */}
        <View style={styles.right}>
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
          <TouchableOpacity style={styles.addBtn} onPress={onToggleSelect}>
            <Text style={[styles.addText, dish.selected && styles.removeText]}>
              {dish.selected ? "Remove" : "Add +"}
            </Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const { width: screenWidth } = Dimensions.get("window");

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
  cardTouchable: {
    flexDirection: "row",
    flex: 1,
  },
  left: { flex: 1, paddingRight: 10 },
  titleRow: { flexDirection: "row", alignItems: "center" },
  title: { fontSize: 16, fontWeight: "700", marginRight: 6 },
  vegNonVegIcon: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  desc: {
    color: "#5b5b5b",
    fontSize: 14,
    marginTop: 4,
  },
  readMore: {
    color: "#0d0e0eff",
    marginTop: 4,
    fontWeight: "600",
  },
  ingredientRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  ingredientIcon: {
    width: 16,
    height: 16,
    marginRight: 4,
  },
  ingredient: {
    color: "#ff7a2f",
    fontWeight: "600",
    fontSize: 14,
  },
  right: {
    width: 110,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 12,
  },
  addBtn: {
    position: "absolute",
    bottom: -8,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#1C1C1C26",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  addText: {
    color: "#28a745",
    fontWeight: "700",
  },
  removeText: {
    color: "#FF941A",
  },
  // Modal Styles
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    width: "100%",
    height: "50%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    padding: 12,
    zIndex: 1000,
  },
  modalImage: {
    width: Math.min(328, screenWidth * 0.9),
    height: 162,
    borderRadius: 24,
    alignSelf: "center",
    marginBottom: 12,
  },
  modalNameRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  modalName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1C1C1C",
  },
  modalAddBtn: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#1C1C1C26",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  modalAddText: {
    color: "#28a745",
    fontWeight: "700",
  },
  modalRemoveText: {
    color: "#FF941A",
  },
  modalDescContainer: {
    flex: 1,
    marginBottom: 8,
  },
  modalDesc: {
    color: "#5b5b5b",
    fontSize: 14,
  },
  modalReadMore: {
    color: "#1a73e8",
    marginTop: 4,
    fontWeight: "600",
  },
  modalIngredient: {
    color: "#ff7a2f",
    fontWeight: "600",
    fontSize: 14,
  },
});