import React from "react";
import { StyleSheet } from "react-native";

import AppText from "./AppText";
import colors from "../config/colors";

function ErrorMessage({ error, visible, style }) {
  if (!visible || !error) return null;

  return <AppText style={[styles.error, style]}>{error}</AppText>;
}

const styles = StyleSheet.create({
  error: { color: "red", fontSize: 12 },
  marginVertical: 5,
});

export default ErrorMessage;
