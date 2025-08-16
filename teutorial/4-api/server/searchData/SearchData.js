import { Text, TextInput, View } from "react-native";
import React, { useState } from "react";

const SearchData = () => {
  const [data, setData] = useState([]);
  const searchUser = async (text) => {
    const url = `http://192.168.29.126:3000/users?q=${text}`;
    // console.warn(url);
    let result = await fetch(url);
    result = await result.json();
    if (result) {
      setData(result);
    }
  };
  return (
    <View style={{ flex: 1 }}>
      <TextInput
        style={{
          borderColor: "skyblue",
          borderWidth: 1,
          margin: 15,
          fontSize: 20,
          marginTop: 40,
        }}
        placeholder={"Search"}
        onChangeText={(text) => {
          searchUser(text);
        }}
      />
      {data.length
        ? data.map((item) => (
            <View
              style={{
                padding: 10,
                flexDirection: "row",
                justifyContent: "space-between",
              }}
              key={item.id}
            >
              <Text style={{ fontSize: 20 }}>{item.name}</Text>
              <Text style={{ fontSize: 20 }}>{item.age}</Text>
              <Text style={{ fontSize: 20 }}>{item.email}</Text>
            </View>
          ))
        : null}
    </View>
  );
};

export default SearchData;
