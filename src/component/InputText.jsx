import React, { useState } from "react";
import { Button, Text,TextInput,View} from "react-native";

const InputText = () => {
    const [name,setUserName] = useState('');
    return (
        <View>
            <Text style={{fontSize:30}}>Input Text</Text>
            <Text style={{fontSize:30}}>User Name : {name}</Text>
            <TextInput style={{fontSize:20, borderWidth:2,borderColor:'green', margin: 10}}
            placeholder="Enter Your Name ..." value={name}
            onChangeText={(value) => setUserName(value)}
            />
            <Button title="Clear" onPress={() => setUserName('')}/>
        </View>
    );
};

export default InputText;






