import React from "react";
import {
  StyleSheet,
  View,
  Text,
  Image,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import colors from "../config/colors";
import Constants from "expo-constants";

function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" translucent />
      <View style={styles.imageContainer}>
        <Image style={styles.image} source={require("../assets/shop.png")} />
      </View>
      <View style={styles.texts}>
        <Text style={styles.title}>Product adding Project</Text>

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={() => navigation.navigate("Home")}
        >
          <Text style={styles.text}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingHorizontal: "5%",
    paddingTop: Constants.statusBarHeight,
  },
  imageContainer: {
    height: "60%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 50,
  },
  image: {
    width: 300,
    height: 300,
  },
  texts: {
    height: "50%",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingTop: 10,
  },
  title: {
    color: colors.primary,
    color: "black",
    fontSize: 20,
    fontFamily: "PoMedium",
    textAlign: "center",
    marginBottom: 10,
  },
  button: {
    backgroundColor: colors.primary,
    // borderColor: "black",
    // borderWidth: 1,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    padding: 7,
    width: "100%",
    marginBottom: 20,
  },
  text: {
    color: "white",
    fontSize: 16,
    fontFamily: "PoBold",
  },
});

export default WelcomeScreen;
