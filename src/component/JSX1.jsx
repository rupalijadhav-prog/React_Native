import React, { useState } from "react";
import { Button, Text, View } from "react-native";

const OnPress = () => {
    const [msg, setMsg] = useState("");

    const getName = () => {
        setMsg("Function called");
    };

    return (
        <View>
            <Text style={{ fontSize: 20 }}>On Press</Text>
            <Button title="Press" onPress={getName} />
            <Text>{msg}</Text>
        </View>
    );
};

export default OnPress;