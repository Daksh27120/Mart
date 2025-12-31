import Search from "@/components/home/search";
import Previousbuy from "@/components/previousbuy";
import { StyleSheet, useWindowDimensions } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
export default function Index() {
  return (
    <SafeAreaProvider>
    <SafeAreaView>

   <Search/>
   <Previousbuy/>
    </SafeAreaView>
</SafeAreaProvider>
  );
}
  const {width,height}=useWindowDimensions()

const styles=StyleSheet.create({
  background: {
  height:height*0.5
    
  },
})