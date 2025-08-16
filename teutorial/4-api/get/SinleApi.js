import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'

const SinleApi = () => {
  const [data,setData]= useState();
  const getApiCall=async()=>{
    const url="https://jsonplaceholder.typicode.com/posts/1";
    let result= await fetch(url);
    result=await result.json();
    setData(result);
  }
  useEffect(()=>{
 getApiCall();
  },[])
  return (
    <View style={{padding:10, margin:15}}>
      <Text style={{fontSize:30}}>Single Api call Data</Text>
      {
        data ? <View>
          <Text style={{fontSize:30,backgroundColor:'green'}}>id: {data.id}</Text>
          <Text style={{fontSize:30,backgroundColor:'yellow'}}>User Id :{data.userId}</Text>
          <Text style={{fontSize:30,backgroundColor:'red'}}>Title: {data.title}</Text>
          <Text style={{fontSize:30,backgroundColor:'blue'}}>Body :{data.body}</Text>
        </View> :null
      }
    </View>
  )
}

export default SinleApi

const styles = StyleSheet.create({})