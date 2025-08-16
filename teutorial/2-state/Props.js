import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Props = (props) => {
  return (
    <View style={styles.container}>
      <Text style={{fontSize:30}}>Name:{props.name} </Text>
      <Text style={{fontSize:30}}>Age:{props.age}</Text>
    </View>
  )
}

export default Props

const styles = StyleSheet.create({
  container:{
    backgroundColor:'yellow',
    flex:1,
    alignItems:"center",
    justifyContent:'center',
   
    
  }
})