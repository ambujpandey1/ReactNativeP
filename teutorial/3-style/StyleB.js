import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const StyleB = () => {
  return (
    <View style={styles.container}>
      <Text style={{fontSize:30,color:'red', backgroundColor:'green'}}>Style in React Native</Text>
      <Text style={styles.textBox}>Style in React Native</Text>
      <Text style={styles.textBox}>Style in React Native</Text>
      <Text style={styles.textBox}>Style in React Native</Text>
    </View>
  )
}

export default StyleB;

const styles = StyleSheet.create({
  container:{
  
    backgroundColor:"red",
    alignItems:'center',
    flex:1,
    justifyContent:'center'
  },
  textBox:{
    color:'#fff',
    fontSize:30,
    backgroundColor:'blue',
    marginBottom:10,
    padding:10,
    borderRadius:10,
    height:100,
    textAlignVertical:'center',
    textAlign:'center',
    borderColor:'red',
    borderWidth:2
  }
})