import React from "react";
import { Button, Text,View} from "react-native";
// import First from "./src/component/First";
// import JSX from "./src/component/JSX";
// import OnPress from "./src/component/OnPress";
// import JSX1 from ".//src/component/JSX1";
// import InputText from "./src/component/InputText";
import LoginForm from "./src/component/LoginForm";

const App = () => {
    return(
        <View>
         {/* <Text style={{fontSize:20}}>React Native</Text>
        <Text style={{fontSize:30,color:'red'}}>React Native</Text>
        <Button title="Press Here"/>
        <Text>CHECK</Text>
        <First/>
        <JSX/>
        <Text>My Btn</Text>
        <JSX1/>
        <OnPress/> 
        <InputText/> */}
        <LoginForm/>
        </View>
    );
};
// const First = () => {
//     return(
//         <View>
//             <Text>Rupali</Text>
//         </View>
//     );
// };
export default App;
