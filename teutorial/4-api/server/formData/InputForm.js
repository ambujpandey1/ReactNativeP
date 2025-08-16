import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useState } from "react";

const InputForm = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState(0);
  const [email, setEmail] = useState("");

  const saveData = async () => {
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
      console.log("Data added");
    }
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
      <TextInput
        style={styles.input}
        value={age}
        keyboardType="numeric"
        placeholder="Enter Age"
        onChangeText={(text) => setAge(text)}
      />
      <TextInput
        style={styles.input}
        value={email}
        placeholder="Enter Email"
        onChangeText={(text) => setEmail(text)}
      />
      <Button title="Save Data" onPress={saveData} />
    </View>
  );
};

export default InputForm;

const styles = StyleSheet.create({
  input: {
    borderColor: "skyblue",
    borderWidth: 1,
    margin: 20,
    fontSize: 20,
  },
});
