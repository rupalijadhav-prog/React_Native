import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {Button, Text, View, StyleSheet, TextInput } from 'react-native';
import Exstyles from './style'

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text>Open up App.js to start working on your app!</Text>
//       <Text>Rupali Jadhav</Text>
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });




// export default function App(){
//   // let name = "RJ";
//   const [name,setName] = useState("Rupali");
//   return(
//     <View>
//       <Text style={{fontSize:30}}>Rupali Jadhav</Text>
//       <Text style={{fontSize:30}}>Like</Text>
//       <Text style={{fontSize:30}}>Share</Text>
//       <Text style={{fontSize:30}}>Subscribe</Text>
//       <Button title='Update Props' onPress={() => setName("Monali")}/>
//       <User name={name} age={29}/>
//     </View>
//   );

// }


// const User = (props) => {
//   console.warn()
//   return(
//     <View style={{backgroundColor:'green'}}>
//       <Text style={{fontSize:20}}>Name : {props.name}</Text>
//       <Text style={{fontSize:20}}>Age : {props.age}</Text>
//     </View>
//   );
// }




// const App = () => {
//   return (
//     <View>
//        <Text style={{fontSize:30, color: 'red', margin: 30}}>Style in React Native</Text>
//        <Text style={styles.textBox}>Style in React Native</Text>
//         <Text style={Exstyles.textBox}>Style in React Native</Text>
//     </View>
//   );
// };

// const styles=StyleSheet.create({
//   textBox:{
//     color:'blue',
//     fontSize:20,
//     backgroundColor:'lightblue',
//     borderRadius: 10,
//     height:50,
//     textAlign:'center',
//     textAlignVertical:'center',
//     borderColor:'black',
//     borderWidth:2
//   }
// }
    
//   )





// export default App;




const App = () => {
  const [name, setName] = useState("");
  return (
    <View>
      <Text style={{fontSize:30,margin:20}}>Handle Text Input</Text>
      <Text style={{fontSize:20,margin:10}}>Your Name is : {name}</Text>
      <TextInput
      style={styles.TextInput}
      placeholder='Enter Your name'
      value={name}
      onChangeText={(text) => setName(text)}
      />
      <Button title='clear input value' onPress={ () => setName('')} />
    </View>
  );
};

const styles = StyleSheet.create({
  TextInput:{
    fontSize:18, 
    color:'black', 
    borderWidth:2, 
    borderColor:'black', 
    margin:10
  }
})
export default App;

