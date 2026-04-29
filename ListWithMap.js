import React from "react";
import { Text, View, StyleSheet, ScrollView } from "react-native";

const App = () => {

    const users = [
        {
            id :11,
            name:"Anil"
        },
        {
            id :12,
            name:"Rahul"
        },
        {
            id :13,
            name:"Ram"
        },
        {
            id :14,
            name:"Seeta"
        },
        {
            id :14,
            name:"Geeta"
        },
        {
            id :15,
            name:"Meena"
        },
         {
            id :15,
            name:"Meena"
        },
         {
            id :15,
            name:"Meena"
        },
         {
            id :15,
            name:"Meena"
        },
         {
            id :15,
            name:"Meena"
        },
         {
            id :15,
            name:"Meena"
        },
         {
            id :15,
            name:"Meena"
        },
         {
            id :15,
            name:"Meena"
        },
         {
            id :15,
            name:"Meena"
        },
         {
            id :15,
            name:"Meena"
        },
         {
            id :15,
            name:"Meena"
        }

    ]



    return(
        <View>
            <Text style = {{fontSize:20,margin:40}}>List With Map Function</Text>
            <ScrollView>
            {
                users.map((item) => <Text style={style.item}>{item.name}</Text>)
            }
            </ScrollView>
        </View>
    );
};

const style = StyleSheet.create({
    item:{
        fontSize:20,
        padding:3,
        color: 'white',
        backgroundColor:'green',
        borderColor:'black',
        margin:10,
        borderWidth:2
    } 
})

export default App;



