import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SearchScreen(){
    return(
   <SafeAreaView>
<View style={styles.searchbar}>
    <Pressable onPress={()=>router.back()}>
        <View>
    <AntDesign name="arrow-left" size={20} /> 
    </View>
     </Pressable>
<TextInput style={styles.input} placeholder="search here"/>
</View>

   </SafeAreaView>
    )
}
const styles=StyleSheet.create({
     searchbar:{
        borderWidth:1,
        borderColor:"black",
        flexDirection:"row",
        alignItems:"center",
        paddingHorizontal:10,
        marginHorizontal:10,
        borderRadius:7
    },
    input:{
        flex:1
    }
})