import React, { useEffect, useState } from "react";
import { Button, StyleSheet, TextInput, View } from "react-native";

const UserModal = (props) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (props.selectedUser) {
      setName(props.selectedUser.name);
      setEmail(props.selectedUser.email);
      setAge(props.selectedUser.age.toString());
    }
  }, [props.selectedUser]);

  const updateUserData = async () => {
    const url = `http://192.168.29.126:3000/users/${props.selectedUser.id}`;
    let result = await fetch(url, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age: Number(age), email }),
    });
    result = await result.json();
    if (result) {
      console.warn(result);
      props.getApiData();
      props.setShowModal(false);
    }
  };

  return (
    <View style={styles.centeredView}>
      <View style={styles.modalView}>
        <TextInput
          style={styles.input}
          value={name}
          placeholder="Enter Name"
          onChangeText={(text) => setName(text)}
        />
        <TextInput
          style={styles.input}
          value={age}
          placeholder="Enter Age"
          keyboardType="numeric"
          onChangeText={(text) => setAge(text)}
        />
        <TextInput
          style={styles.input}
          value={email}
          placeholder="Enter Email"
          onChangeText={(text) => setEmail(text)}
        />
        <View style={{ marginBottom: 15 }}>
          <Button title="Update" onPress={updateUserData} />
        </View>
        <Button title="Close" onPress={() => props.setShowModal(false)} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalView: {
    backgroundColor: "skyblue",
    padding: 40,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    elevation: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "black",
    width: 250,
    marginBottom: 15,
  },
});

export default UserModal;
