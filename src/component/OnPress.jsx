import React from "react";

import { Button, Text,View } from "react-native";
const OnPress = () => {
    const getName = () => {
        console.log("Function")
    }
    return (
        <View>
        <Text style={{fontSize:20}}>On Press</Text>
        <Button title="Press" onPress={getName}/>
        </View>
    );
};
export default OnPress;






