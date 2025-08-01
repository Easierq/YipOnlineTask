import React, { useContext } from "react";
import { useFocusEffect } from "@react-navigation/native";

import {
  View,
  Text,
  BackHandler,
  StyleSheet,
  ScrollView,
  StatusBar,
  Image,
  TouchableOpacity,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import colors from "../config/colors";
import { HeaderBtn, Logo } from "../components/ScreenHeaderBtn";
import AppButton from "../components/AppButton";
import ProductCard from "../components/ProductCard";
import { ProductContext } from "../context/productContext";

function HomeScreen({ navigation }) {
  const { products, resetProducts } = useContext(ProductContext);

  useFocusEffect(
    React.useCallback(() => {
      const backHandler = BackHandler.addEventListener(
        "hardwareBackPress",
        () => {
          return true;
        }
      );

      return () => backHandler.remove(); // cleanup
    }, [])
  );

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        backgroundColor: "white",
      },
      headerRightContainerStyle: {
        marginRight: 12,
      },
      headerLeftContainerStyle: {
        marginLeft: 12,
      },
      headerRight: () => (
        <HeaderBtn onPress={() => navigation.navigate("Add")} />
      ),
      headerLeft: () => <Logo />,
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" translucent />
      <View style={styles.top}>
        {products?.length > 0 && (
          <Text style={styles.welcome}>All Products</Text>
        )}
        {products.length > 0 && (
          <TouchableOpacity
            style={styles.topbutton}
            onPress={resetProducts}
            activeOpacity={0.9}
          >
            <Text style={styles.toptext}>Clear all</Text>
            <MaterialCommunityIcons
              name="cancel"
              size={20}
              color="#d32f2f"
              style={styles.icon}
            />
          </TouchableOpacity>
        )}
      </View>

      {products?.length > 0 ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          // contentContainerStyle={{ paddingHorizontal: 15 }}
        >
          <Text style={styles.heading}>Total ({products.length}) products</Text>
          <View style={styles.products}>
            {products.map((item, index) => {
              return <ProductCard key={index} item={item} />;
            })}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.noproducts}>
          <Image
            source={require("../assets/room.png")}
            style={styles.noimage}
          />
          <Text style={styles.notext}>No products...</Text>
          <AppButton
            title="Add Product"
            style={{
              borderBottomWidth: 5,
              width: "60%",
              marginTop: 20,
            }}
            onPress={() => navigation.navigate("Add")}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FBFBFB",
    padding: 15,
  },
  top: {
    flexDirection: "row",
    marginBottom: 10,
    justifyContent: "space-between",
  },
  welcome: {
    fontSize: 24,
    fontFamily: "PoLight",
    color: colors.black,
  },
  topbutton: {
    backgroundColor: "#ffcdd2",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 2,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  toptext: {
    color: "#d32f2f",
    fontFamily: "PoSemiBold",
  },
  icon: {
    marginBottom: 3,
    marginLeft: 2,
  },
  heading: {
    fontSize: 16,
    fontFamily: "PoRegular",
    color: colors.primary,
    marginBottom: 3,
  },
  products: {},
  noproducts: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    justifyContent: "center",
  },
  noimage: {
    width: 140,
    height: 140,
  },
  notext: {
    fontSize: 20,
    fontFamily: "PoMedium",
    color: "#017882",
    color: colors.primary,
  },
});

export default HomeScreen;
