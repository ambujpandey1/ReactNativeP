import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'

const ListApiData = () => {
   const [data,setData]= useState([]);
   
    const getApiCall=async()=>{
      const url="https://jsonplaceholder.typicode.com/posts";
      let result= await fetch(url); // default get method
      result=await result.json();
      setData(result);
    }
   
    useEffect(()=>{
   getApiCall();
    },[])
  return (
    <View> <Text style={{fontSize:30,marginTop:20}}>List  Api call Data</Text>
    <ScrollView style={{padding:10, margin:15}}>
          <Text style={{fontSize:30}}>List  Api call Data</Text>
          {
            data.length ? data.map((item)=><View>
            <Text style={{fontSize:30,backgroundColor:'green'}}>id: {item.id}</Text>
            <Text style={{fontSize:30,backgroundColor:'yellow'}}>User Id :{item.userId}</Text>
            <Text style={{fontSize:30,backgroundColor:'red'}}>Title: {item.title}</Text>
            <Text style={{fontSize:30,backgroundColor:'blue'}}>Body :{item.body}</Text>
          </View>)
              :null
          }
        </ScrollView>
        </View>
  )
}

export default ListApiData

const styles = StyleSheet.create({})