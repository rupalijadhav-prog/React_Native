import react from "react";
import { Button, Text,View} from "react-native";

const App = () => {
    return(
        <View>
        <Text style={{fontSize:20}}>React Native</Text>
        <Text style={{fontSize:30,color:'red'}}>React Native</Text>
        <Button title="Press Here"/>
        </View>
    );
};
export default App;
