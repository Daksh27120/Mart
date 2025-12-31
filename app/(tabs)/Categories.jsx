import Search from "@/components/home/search";
import { StatusBar, StyleSheet, View } from "react-native";
import InterconnectedLists from "../../components/categories/interconnectedlist";

export default function Categories(){
  return(
    <View style={{flex:1}}>
        <View style={styles.search}>
          <Search  />
        </View>
        <InterconnectedLists/>
    </View>
  )
}
 const styles=StyleSheet.create({
    search:{
        paddingTop:StatusBar.currentHeight,
        paddingBottom:20,
        backgroundColor:"red"
    }
 })