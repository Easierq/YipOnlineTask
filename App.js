import "react-native-gesture-handler";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import navigationTheme from "./app/navigation/navigationTheme";

import { useFonts } from "expo-font";
import HomeNavigator from "./app/navigation/HomeNavigator";
import { ProductProvider } from "./app/context/productContext";

export default function App() {
  const [isLoaded] = useFonts({
    PoBlack: require("./assets/fonts/Poppins-Black.ttf"),
    PoBold: require("./assets/fonts/Poppins-Bold.ttf"),
    PoExLight: require("./assets/fonts/Poppins-ExtraLight.ttf"),
    PoLight: require("./assets/fonts/Poppins-Light.ttf"),
    PoMedium: require("./assets/fonts/Poppins-Medium.ttf"),
    PoRegular: require("./assets/fonts/Poppins-Regular.ttf"),
    PoSemiBold: require("./assets/fonts/Poppins-SemiBold.ttf"),
    PoThin: require("./assets/fonts/Poppins-Thin.ttf"),
  });

  if (!isLoaded) {
    return null;
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      <ProductProvider>
        <HomeNavigator />
      </ProductProvider>
    </NavigationContainer>
  );
}
