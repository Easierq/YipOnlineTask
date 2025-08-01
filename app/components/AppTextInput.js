import React from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import colors from "../config/colors";

function AppTextInput({
  icon,
  width = "100%",
  inputWidth = "100%",
  placeholder,
  style,
  ...otherProps
}) {
  return (
    <View style={[styles.container, style, { width }]}>
      {icon && (
        <MaterialCommunityIcons
          name={icon}
          size={20}
          color="#E9E9E9"
          style={styles.icon}
        />
      )}
      <TextInput
        style={[styles.input, { width: inputWidth }]}
        placeholder={placeholder}
        placeholderTextColor="lightgray"
        {...otherProps}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderColor: "black",
    backgroundColor: "#fff",
    borderRadius: 4,
    flexDirection: "row",
    padding: 0,
    paddingVertical: 4,
    paddingHorizontal: 12,
    alignItems: "center",
    borderWidth: 0.8,
    borderColor: "#DFE2E4",
    borderBottomWidth: 5,
  },
  icon: {
    marginRight: 8,
    color: "#6e6969",
    color: "lightgrey",
  },
  input: {
    fontSize: 15,
    color: "#0c0c0c",
    fontWeight: "400",
  },
});

export default AppTextInput;
