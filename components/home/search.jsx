import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";


export default function Search(){
return(
    <Pressable onPress={()=>router.navigate("/Searchscreen")}>
    <View style={styles.searchabar}>
        <Ionicons name="search" size={20}/>
       <Text>Search..</Text>
    </View>
    </Pressable>
)
}

const styles=StyleSheet.create({                                
    searchabar:{
        borderWidth:1,
        backgroundColor:"white",
        borderColor:"black",
        flexDirection:"row",
        alignItems:"center",
        padding:10,
        marginHorizontal:10,
        borderRadius:16
    }
})