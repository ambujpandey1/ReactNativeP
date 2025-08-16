
import { Button, StyleSheet, Text, View } from 'react-native';

export default function Basic() {
  return (
    <View style={{flex:1, backgroundColor:'yellow',alignItems:'center',justifyContent:'center'}}>
      <Text style={{backgroundColor:'red', color:'green',margin:4,fontSize:25}}>This is my first app</Text>
      <Button title='First Button' onPress={()=>console.log("Pressed button first time")}/>
<View style={styles.secondButton}>
  <Text style={styles.text}>This is second Button</Text>
        <Button title='Second Button' ></Button>
        </View>
    </View>
  );
}

const styles=StyleSheet.create({
  secondButton:{
    margin:5,
    backgroundColor:'black',

  },
  text:{
    color:'white',
    fontSize:33,
    padding:14,
    height:100,
   
  }
})