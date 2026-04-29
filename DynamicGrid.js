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
        }

    ]
    return(
        <View>
            <Text style={{fontSize:30, margin:40}}>Grid with Dynamic Data</Text>
            
            <View style={{flex:1, flexDirection:'row',flexWrap:'wrap'}}>
                {/* <Text style={style.item}>Sam</Text>
                <Text style={style.item}>Sam</Text>
                <Text style={style.item}>Sam</Text>
                <Text style={style.item}>Sam</Text>
                <Text style={style.item} >Sam</Text>
                <Text style={style.item} >Sam</Text>
                <Text style={style.item} >Sam</Text> */}
                
                {
                    users.map((item) => <Text style={style.item}>{item.name}</Text>)
                }
                
            </View>
            


        </View>
    );
};

const style = StyleSheet.create({
    item:{
        backgroundColor:'black',
        color:'white',
        margin:5,
        padding:5,
        width:100,
        height:100,
        fontSize:25,
        textAlignVertical:'center',
        textAlign:'center'

    }
})
export default App;