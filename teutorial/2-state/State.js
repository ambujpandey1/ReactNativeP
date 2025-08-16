import { View, Text, Button } from 'react-native'
import React, { useState } from 'react'

import { StyleSheet } from 'react-native';
const State = () => {
  const [name, setName]=useState('Pandey Ambuj');

  const testName=()=>{
    setName('Ambuj Pandey');
  }
  return (
    <View style={styles.stateContainer}>
      <View style={styles.insideC}>
      <Text>State useState</Text>
      <Text>{name}</Text>
      <Button title='Update Name' onPress={testName}/>
      </View>
    </View>
  )
}

export default State;

const styles=StyleSheet.create({
  stateContainer:{
    flex:1,
    backgroundColor:'red',
    alignItems:'center',
    justifyContent:'center',
    padding:100
    
  },
  insideC:{
    backgroundColor:'white',
    height:200,
    width:300,
    justifyContent:'center',
    borderRadius:50,
    alignItems:'center'
  }
  
})
