import React, { useEffect, useRef } from "react";
import { Text, StyleSheet, Animated } from "react-native";

const AppNotify = ({ type, text }) => {
  const height = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(height, {
      toValue: 36,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, []);

  const backgroundColor = type === "error" ? "rgba(255,0,0,0.7)" : "#58cc02";

  return (
    <Animated.View style={[styles.container, { height, backgroundColor }]}>
      <Text
        style={{
          color: "white",
          fontSize: 14,
          fontFamily: "PoMedium",
          textAlign: "center",
        }}
      >
        {text}
      </Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    paddingHorizontal: 10,
  },
});

export default AppNotify;
