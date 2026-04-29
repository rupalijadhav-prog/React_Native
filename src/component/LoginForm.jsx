import React, { useState } from "react";
import { Button, Text,TextInput,TouchableOpacity,View, StyleSheet} from "react-native";

const LoginForm = () => {
    const [email, setEmail] = useState ('');
    const [password, setPassword]= useState ('');
    const handleLogic = () => {
        console.log('Email : ', email );
        console.log('Password : ', password );

        setEmail('');
        setPassword('');
    }

    return(
        <View style={styles.container}>
            <Text style={styles.heading}>Login From</Text>
            <TextInput style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            />


         <TextInput style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry = {true}


         />
         <TouchableOpacity onPress={handleLogic} style={styles.button}>
            <Text style={styles.buttonText}>Login</Text>
         </TouchableOpacity>

        </View>
    );
};

const styles = StyleSheet.create({
    container : {
        justifyContent:'center',
        paddingHorizontal : 20,
        paddingTop:40,
        backgroundColor:'#f0f0f0'
    },
    heading:{
        fontSize:20,
        fontWeight:'bold',
        marginBottom: 30,
        textAlign: 'center',
        color: '#333'
    },
    input :{
        height:50,
        borderColor:'black',
        borderWidth:1,
        marginBottom:20,
        paddingHorizontal:15,
        borderRadius:10,
        backgroundColor:'#f7f7f7',
        fontSize:16,
        color: '#130e0e'
    },
    button:{
        backgroundColor:'#9b5af6',
        paddingVertical: 15,
        borderRadius: 10,
        alignItems:'center'
    },
    buttonText:{
        color:'#666',
        fontSize:18,
        fontWeight: 'bold'
    }
});




export default LoginForm;