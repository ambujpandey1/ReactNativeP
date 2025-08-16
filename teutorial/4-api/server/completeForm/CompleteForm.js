import React, { useEffect, useState } from "react";
import { Button, Modal, StyleSheet, Text, View } from "react-native";
import UserModal from "./UserModal";
import { getApiData } from "./getApiData";
import { deleteData } from "./deleteData.js";
import { updateUser } from "./updateUser";

const CompleteForm = () => {
  const [data, setData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    getApiData(setData);
  }, []);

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
              <Button
                title="Delete"
                onPress={() => deleteData(item.id, setData)}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Button
                title="Update"
                onPress={() => updateUser(item, setShowModal, setSelectedUser)}
              />
            </View>
          </View>
        ))
      ) : (
        <Text>No data available</Text>
      )}

      <Modal visible={showModal} transparent={true}>
        <UserModal
          setShowModal={setShowModal}
          selectedUser={selectedUser}
          getApiData={() => getApiData(setData)}
        />
      </Modal>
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
});

export default CompleteForm;
