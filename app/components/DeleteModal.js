import React, { useState, useContext } from "react";

import { View, StyleSheet, Text, Modal, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFavouriteContext } from "../context/favouriteContext";
import { useNavigation } from "@react-navigation/native";
import colors from "../config/colors";

function DeleteModal({ item, handleDelete }) {
  const { removeProperty } = useFavouriteContext();
  const [openDelete, setOpenDelete] = useState(false);
  const navigation = useNavigation();

  const handleYesClick = () => {
    removeProperty(item._id);
    handleDelete(item._id);
    setOpenDelete(false);
  };

  const handleNoClick = () => {
    setOpenDelete(false);
  };

  const handleContainerClick = (event) => {
    event.stopPropagation();
  };

  return (
    <>
      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.editButton}
          activeOpacity={0.8}
          onPress={() => navigation.navigate("ListingsUpdate", item)}
        >
          <MaterialCommunityIcons
            name="pencil"
            size={16}
            color="white"
            style={styles.icon}
          />
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => setOpenDelete(true)}
          activeOpacity={0.6}
        >
          <MaterialCommunityIcons
            name="delete"
            size={16}
            color="white"
            style={styles.icon}
          />
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
      <Modal
        animationType="fade"
        statusBarTranslucent={true}
        visible={openDelete}
        transparent={true}
      >
        <TouchableOpacity
          style={styles.modalDrop}
          activeOpacity={1}
          onPress={() => setOpenDelete(false)}
        >
          <TouchableOpacity
            style={styles.container}
            activeOpacity={1}
            onPress={handleContainerClick}
          >
            <Text style={styles.popmsg}>
              Are you sure you want to delete this property?
            </Text>
            <View style={styles.yncon}>
              <TouchableOpacity
                style={styles.yn}
                onPress={handleYesClick}
                activeOpacity={0.6}
              >
                <Text style={styles.ynText}>Yes</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.no}
                activeOpacity={0.8}
                onPress={handleNoClick}
              >
                <Text style={styles.noText}>No</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  modalDrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    width: "90%",
    padding: 16,
    paddingVertical: 20,
    borderColor: "black",
    backgroundColor: "white",
    borderRadius: 5,
    shadowColor: "grey",
    shadowOffset: { width: 10, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 10,
  },
  popmsg: {
    fontSize: 18,
    fontFamily: "PoMedium",
    textAlign: "center",
    marginBottom: 15,
  },
  yncon: {
    alignItems: "center",
    gap: 10,
  },
  yn: {
    width: "100%",
    backgroundColor: "red",
    paddingVertical: 5,
    paddingHorizontal: 5,
    borderRadius: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  ynText: {
    fontSize: 16,
    fontFamily: "PoBold",
    color: "white",
  },
  no: {
    width: "100%",
    backgroundColor: "#ccc",
    backgroundColor: "lightgray",
    borderColor: "lightgray",
    borderWidth: 1,
    paddingVertical: 5,
    paddingHorizontal: 5,
    borderRadius: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  noText: {
    fontSize: 16,
    fontFamily: "PoBold",
    color: "black",
  },
  buttons: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 5,
  },
  editButton: {
    backgroundColor: colors.primary,
    borderRadius: 5,
    paddingVertical: 5,
    flexDirection: "row",
    alignContent: "center",
    justifyContent: "center",
    gap: 3,
    width: "30%",
    width: "49.2%",
  },
  deleteButton: {
    backgroundColor: "red",
    borderRadius: 5,
    paddingVertical: 5,
    flexDirection: "row",
    alignContent: "center",
    justifyContent: "center",
    gap: 3,
    width: "30%",
    width: "49.2%",
  },
  icon: {
    marginTop: 1.3,
  },
  editText: {
    fontFamily: "PoRegular",
    color: "white",
  },
  deleteText: {
    fontFamily: "PoRegular",
    color: "white",
  },
});

export default DeleteModal;
