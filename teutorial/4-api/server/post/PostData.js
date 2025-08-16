import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const PostData = () => {

  const saveApiData= async()=>{
    const data={
      "name":'Sam',
      "age":24,
      "email":"sam@gmail.com"
    }

    const url="http://192.168.29.126:3000/users";
    let result = await fetch(url, {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(data)
    })
    result= await result.json();
    console.warn(result);
  }
  return (
    <View>
      <Text style={{fontSize:30}}>PostData Post Api call</Text>
      <Button title='Save Data' onPress={saveApiData}/>
    </View>
  )
}

export default PostData

const styles = StyleSheet.create({})