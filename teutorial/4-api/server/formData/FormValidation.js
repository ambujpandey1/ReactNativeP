import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";

const FormValidation = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);
  const [email, setEmail] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // for validation
  const [nameError, setNameError] = useState(false);
  const [ageError, setAgeError] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const saveData = async () => {
    if (!name) {
      setNameError(true);
    } else {
      setNameError(false);
    }
    if (!age) {
      setAgeError(true);
    } else {
      setAgeError(false);
    }
    if (!email) {
      setEmailError(true);
    } else {
      setEmailError(false);
    }

    if (!name || !age || !email) {
      return false;
    }

    console.warn(name);
    console.warn(age);
    console.warn(email);

    const url = "http://192.168.29.126:3000/users";
    let result = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, age }),
    });
    result = await result.json();
    if (result) {
      // console.log("Data added");
      setSuccessMessage("Data is Added  Successfully!");
    }

    setName("");
    setAge(0);
    setEmail("");
  };
  return (
    <View>
      <Text style={{ fontSize: 30, marginTop: 30, paddingLeft: 10 }}>
        InputForm Post Api call{" "}
      </Text>
      <TextInput
        style={styles.input}
        value={name}
        placeholder="Enter Name"
        onChangeText={(text) => setName(text)}
      />
      {nameError ? (
        <Text style={styles.error}>Please Enter Valid Name</Text>
      ) : null}
      <TextInput
        style={styles.input}
        value={age}
        keyboardType="numeric"
        placeholder="Enter Age"
        onChangeText={(text) => setAge(text)}
      />
      {ageError ? (
        <Text style={styles.error}>Please Enter Valid Age</Text>
      ) : null}
      <TextInput
        style={styles.input}
        value={email}
        placeholder="Enter Email"
        onChangeText={(text) => setEmail(text)}
      />
      {emailError ? (
        <Text style={styles.error}>Please Enter Valid Email</Text>
      ) : null}
      <Button title="Save Data" onPress={saveData} />
      {successMessage ? (
        <Text style={styles.success}>{successMessage}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    borderColor: "skyblue",
    borderWidth: 1,
    margin: 20,
    fontSize: 20,
    marginBottom: 5,
  },
  error: {
    color: "red",
    paddingLeft: 20,
  },
  success: {
    color: "green",
    paddingLeft: 20,
    marginTop: 10,
  },
});

export default FormValidation;
