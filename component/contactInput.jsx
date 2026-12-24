import { StyleSheet, Text, View, TextInput, Button } from "react-native";
import { useState } from "react";
import React from "react";

const contactInput = ({addContactHandler}) => {
  const [nameInput, setNameInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");

  const nameInputHandler = (val) => {
    setNameInput(val);
  };

  const phoneInputHandler = (val) => {
    setPhoneInput(val);
  };
const onPressHandler = () => {
  addContactHandler({
    id: Math.random().toString(),
    name: nameInput,
    number: phoneInput,
  });
  setNameInput("");
  setPhoneInput("");
};
  return (
    <View style={styles.listContainer}>
      <Text style={styles.heading}>Add a new contact</Text>
      <TextInput
        placeholder="Name ..."
        style={styles.input}
        onChangeText={nameInputHandler}
        value={nameInput}
      />
      <TextInput
        placeholder="Phone ..."
        style={styles.input}
        onChangeText={phoneInputHandler}
        value={phoneInput}
      />
      <Button title="Add Contact" onPress={onPressHandler} />
    </View>
  );
};

export default contactInput;

const styles = StyleSheet.create({
  inputContainer: {
    flex: 1,
    marginTop: 30,
  },
  
  heading: {
    color: "#2196f3",
    fontSize: 27,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  input: {
    borderWidth: 2,
    borderColor: "#2196f3",
    borderRadius: 10,
    padding: 10,
    marginBottom: 30,
  },
});
