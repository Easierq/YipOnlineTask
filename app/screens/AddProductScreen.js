import React, { useContext, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from "react-native";

import * as Yup from "yup";
import { Formik } from "formik";
import AppTextInput from "../components/AppTextInput";
import ErrorMessage from "../components/ErrorMessage";
import AppNotify from "../components/AppNotify";
import colors from "../config/colors";
import PhotoUpload from "../components/PhotoUpload";
import { ProductContext } from "../context/productContext";

const validationSchema = Yup.object().shape({
  name: Yup.string().required().min(5).label("Name"),
  price: Yup.string().required().min(1).max(8).label("Price"),
  photo: Yup.string().required().label("Photo"),
});

function AddProductScreen({ navigation }) {
  const { addProduct } = useContext(ProductContext);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleAdd = async (values, { resetForm }) => {
    const { name, price, photo } = values;
    try {
      const data = await addProduct({ name, price, photo });
      if (!data) {
        setError("Limit Reached, You can only upload 5 products.");
        setTimeout(() => {
          setError("");
        }, 1000 * 2);
        setTimeout(() => {
          navigation.navigate("Home");
        }, 1000 * 2);
        return;
      }
      setSuccess("Product added successfully");
      setTimeout(() => {
        setSuccess("");
      }, 1000 * 1.9);
      setTimeout(() => {
        navigation.navigate("Home");
      }, 1000 * 2);
    } catch (error) {
      setError("Something went wrong...");
      setTimeout(() => {
        setError("");
      }, 1000 * 2);
    }
  };
  // if (true) {

  //   } else {

  // };

  return (
    <View style={styles.container}>
      {success && <AppNotify type="success" text={success} />}
      {error && <AppNotify type="error" text={error} />}

      <ScrollView showsVerticalScrollIndicator={false}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor="white"
          translucent
        />
        <View style={styles.wrapper}>
          <Text style={styles.heading}>Add Product</Text>

          <Formik
            initialValues={{
              name: "",
              price: "",
              photo: "",
            }}
            onSubmit={handleAdd}
            validationSchema={validationSchema}
          >
            {({
              // handleChange,
              handleSubmit,
              errors,
              setFieldTouched,
              touched,
              values,
              setFieldValue,
            }) => (
              <>
                <Text style={styles.label}>Product photo</Text>
                <PhotoUpload name="photo" />
                <ErrorMessage error={errors.photo} visible={touched.photo} />
                <Text style={styles.label}>Product name</Text>
                <AppTextInput
                  autoCapitalize="none"
                  placeholder="Enter name"
                  name="name"
                  onBlur={() => setFieldTouched("name")}
                  onChangeText={(text) => setFieldValue("name", text)}
                  value={values.name}
                />
                <ErrorMessage error={errors.name} visible={touched.name} />
                <Text style={styles.label}>Price</Text>
                <AppTextInput
                  placeholder="e.g 10000"
                  keyboardType="numeric"
                  name="price"
                  onBlur={() => setFieldTouched("price")}
                  onChangeText={(text) => setFieldValue("price", text)}
                  value={values.price}
                />
                <ErrorMessage error={errors.price} visible={touched.price} />
                <TouchableOpacity
                  style={styles.btn}
                  onPress={handleSubmit}
                  activeOpacity={0.8}
                >
                  <Text style={styles.text}>Sumbit</Text>
                </TouchableOpacity>
              </>
            )}
          </Formik>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  wrapper: {
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 30,
  },
  heading: {
    color: "#3B4144",
    color: "#000",
    fontSize: 26,
    fontFamily: "PoRegular",
  },
  label: {
    color: "gray",
    fontSize: 13,
    marginBottom: 2,
    textAlign: "left",
    fontFamily: "PoMedium",
    marginTop: 20,
  },
  text: {
    color: "white",
    fontSize: 20,
  },
  btn: {
    backgroundColor: colors.primary,
    flexDirection: "row",
    justifyContent: "center",
    borderRadius: 10,
    padding: 10,
    width: "60%",

    marginBottom: 12,
    marginTop: 12,
  },
});

export default AddProductScreen;
