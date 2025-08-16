import { StyleSheet, Text, FlatList, View } from 'react-native';
import React, { useEffect, useState } from 'react';

const FlateApiData = () => {
  const [data, setData] = useState([]);

  const getApiCall = async () => {
    const url = "https://jsonplaceholder.typicode.com/posts";
    let result = await fetch(url);
    result = await result.json();
    setData(result);
  };

  useEffect(() => {
    getApiCall();
  }, []);

  const renderItem = ({ item }) => (
    <View style={{borderBottomColor:'black',borderBottomWidth:1,padding:10,paddingBottom:10,marginBottom:10}}>
      <Text style={{ fontSize: 20, backgroundColor: 'green' }}>id: {item.id}</Text>
      <Text style={{ fontSize: 10 }}>User Id: {item.userId}</Text>
      <Text style={{ fontSize: 15}}>Title: {item.title}</Text>
      <Text style={{ fontSize: 15 }}>Body: {item.body}</Text>
    </View>
  );

  return (
    <View style={{ padding: 10, margin: 15 }}>
      <Text style={{ fontSize: 30 }}>FlatList Api call Data</Text>
      {data.length > 0 ? (
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
        />
      ) : null}
    </View>
  );
};

export default FlateApiData;