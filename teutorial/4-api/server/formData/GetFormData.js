import React, { useEffect, useState } from "react";
import { Button, Modal, StyleSheet, Text, TextInput, View } from "react-native";

const GetFormData = () => {
  const [data, setData] = useState([]);

  const getApiData = async () => {
    try {
      const url = "http://192.168.29.126:3000/users";
      let result = await fetch(url);
      result = await result.json();
      setData(result);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // delte the data
  const deleteData = async (id) => {
    const url = "http://192.168.29.126:3000/users";
    let result = fetch(`${url}/${id}`, {
      method: "delete",
    });
    result = await result.json();
    if (result) {
      console.warn("User Deleted");
      getApiData();
    }
  };
  useEffect(() => {
    getApiData();
  }, []);

  // update the data
  const [showModal, setshowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const updateUser = (data) => {
    setshowModal(true);
    setSelectedUser(data);
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.dataWrapper,
          { marginTop: 30, backgroundColor: "skyblue" },
        ]}
      >
        <View style={{ flex: 1 }}>
          <Text>Name</Text>
        </View>
        <View style={{ flex: 2 }}>
          <Text>Age</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text>Operations</Text>
        </View>
      </View>

      {data.length > 0 ? (
        data.map((item) => (
          <View key={item.id} style={styles.dataWrapper}>
            <View style={{ flex: 1 }}>
              <Text>{item.name}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text>{item.age}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Button title="Delete" onPress={() => deleteData(item.id)} />
            </View>
            <View style={{ flex: 1 }}>
              <Button title="Update" onPress={() => updateUser(item)} />
            </View>
          </View>
        ))
      ) : (
        <Text>No data available</Text>
      )}

      <Modal visible={showModal} transparent={true}>
        <UserModal
          setshowModal={setshowModal}
          selectedUser={selectedUser}
          getApiData={getApiData}
        />
      </Modal>
    </View>
  );
};

const UserModal = (props) => {
  console.log(props.selectedUser);

  const [name, setName] = useState(undefined);
  const [age, setAge] = useState(undefined);
  const [email, setEmail] = useState(undefined);

  useEffect(() => {
    if (props.selectedUser) {
      setName(props.selectedUser.name);
      setEmail(props.selectedUser.email);
      setAge(props.selectedUser.age.toString());
    }
  }, [props.selectedUser]);

  const updateUserData = async () => {
    console.warn(name, age, email, props.selectedUser.id);
    const url = "http://192.168.29.126:3000/users";
    const id = props.selectedUser.id;
    let result = await fetch(`${url}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age, email }),
    });
    result = await result.json();
    if (result) {
      console.warn(result);
      props.getApiData();
      props.setshowModal(false);
    }
  };
  return (
    <View style={styles.centeredView}>
      <View style={styles.modalview}>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={(text) => setName(text)}
        />
        <TextInput
          style={styles.input}
          value={age}
          onChangeText={(text) => setAge(text)}
        />
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={(text) => setEmail(text)}
        />
        <View style={{ marginBottom: 15 }}>
          <Button title="Update" onPress={updateUserData} />
        </View>
        <Button title="Close" onPress={() => props.setshowModal(false)} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  dataWrapper: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "orange",
    margin: 5,
    padding: 8,
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalview: {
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
    // fontSize: 20,
  },
});

export default GetFormData;
