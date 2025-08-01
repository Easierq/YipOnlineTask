import React from "react";
import { View, StyleSheet, Text, Image, Dimensions } from "react-native";
import colors from "../config/colors";

function ProductCard({ item }) {
  return (
    <View style={styles.card}>
      <Image style={styles.image} source={{ uri: item.photo }} />
      <View style={styles.detailsContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.price} numberOfLines={2}>
          ${item.price}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 15,
    backgroundColor: colors.white,
    marginBottom: 20,
    overflow: "hidden",
  },
  detailsContainer: {
    padding: 10,
  },
  image: {
    width: "100%",
    height: 200,
    backgroundColor: "black",
  },
  title: {
    fontSize: 16,
    fontFamily: "PoMedium",
    textTransform: "capitalize",
    marginBottom: 2,
  },
  price: {
    color: colors.primary,
    fontSize: 20,
    fontFamily: "PoSemiBold",
  },
});

export default ProductCard;
