import React from "react";
import { Image, TouchableOpacity, StyleSheet, Text } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import colors from "../config/colors";

export function Logo({ onPress }) {
  return (
    <TouchableOpacity style={styles.logo} onPress={onPress} activeOpacity={0.9}>
      <Image style={styles.image} source={require("../assets/logo.png")} />
    </TouchableOpacity>
  );
}

export function HeaderBtn({ onPress }) {
  return (
    <TouchableOpacity
      style={styles.HeaderBtnContainer}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <Text style={styles.text}>Add</Text>
      <MaterialCommunityIcons
        name="plus"
        size={20}
        color={colors.white}
        style={styles.icon}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  logo: {
    justifyContent: "center",
    alignItems: "center",
  },
  HeaderBtnContainer: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 5,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 45,
    height: 24,
  },
  text: {
    color: "white",
    fontFamily: "PoSemiBold",
  },
  icon: {
    marginBottom: 3,
    marginLeft: 1,
  },
});
