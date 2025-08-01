import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

import HomeScreen from "../screens/HomeScreen";
import WelcomeScreen from "../screens/WelcomeScreen";
import AddProductScreen from "../screens/AddProductScreen";

const Stack = createStackNavigator();

function HomeNavigator(props) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
        options={{
          headerShown: false,
          headerShadowVisible: false,
          headerTitle: "",
        }}
      />
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: true,
          headerShadowVisible: false,
          headerTitle: "",
        }}
      />
      <Stack.Screen
        name="Add"
        component={AddProductScreen}
        options={{
          headerShown: true,
          headerShadowVisible: false,
          title: "Add Product",
        }}
      />
    </Stack.Navigator>
  );
}

export default HomeNavigator;
