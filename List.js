import React from "react";
import { FlatList, Text, View,StyleSheet } from "react-native";
const List = () => {
    const users = [
        {
            id :1,
            name:"Anil"
        },
        {
            id :2,
            name:"Rahul"
        },
        {
            id :3,
            name:"Ram"
        },
        {
            id :4,
            name:"Seeta"
        }

    ]
          

    return (
        <View>
            <Text style= {{margin:40, fontSize:20}}> List With Flat List Component </Text>

            <FlatList
            data={users}
            renderItem={({item}) => <Text style={style.item}>{item.name}</Text>}
            keyExtractor={item => item.id}
            />
        </View>
    );
};

const style = StyleSheet.create({
    item:{
        fontSize:20,
        padding:3,
        color: 'black',
        backgroundColor:'pink',
        borderColor:'black',
        margin:10,
        borderWidth:2

    } 
})


export default List;
