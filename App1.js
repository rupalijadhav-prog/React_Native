import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {Button, Text, View, StyleSheet, TextInput } from 'react-native';
// import Exstyles from './style'

const App1 = () => {
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [display, setDisplay] = useState(false);
    const resetForm = () =>{
        setDisplay(false);
        setEmail("");
        setName("");
        setPassword("");
    }


    return(
        <View>
            <Text style={{margin:20, fontSize:25}}>Simple Form in React Native</Text>
            
            <TextInput 
            style = {styles.TextInput}
            placeholder='Enter User Name...'
            value={name}
            onChangeText={(text) => setName(text) }
            />

             <TextInput 
            style = {styles.TextInput}
            placeholder='Enter Your Email...'
            value={email}
            onChangeText={(text) => setEmail(text) }
            />

             <TextInput 
            style = {styles.TextInput}
            placeholder='Enter Password...'
            secureTextEntry = {true}
            value={password}
            onChangeText={(text) => setPassword(text) }
            />
            <View style={{marginBottom:10, width:350,alignItems:'center'}}>
                <Button title='Clear Details' onPress={resetForm}/>
            </View>
            <View style={{ width:350,alignItems:'center'}}>
                <Button title='Print Details' onPress={() => setDisplay(true)}  />
                <View>{
                    display ? 
                    <View>
                        <Text style={{fontSize:15}}> Name is : {name}</Text>
                         <Text style={{fontSize:15}}> Email is : {email}</Text>
                          <Text style={{fontSize:15}}> Password is : {password}</Text>
                    </View>
                    :null
                }
                </View>
            </View>
            
        </View>
    )
}

const styles = StyleSheet.create({
    TextInput:{
        fontSize:18,
        color:'black',
        borderWidth:2,
        borderColor:'black',
        margin:10
    }
})

export default App1;