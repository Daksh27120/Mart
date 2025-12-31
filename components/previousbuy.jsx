import { ScrollView, StyleSheet, Text, View } from "react-native";
import ProductCard from "./home/productcard";
const product={
    product_name:"Amul toned Milk",
    Product_Images:"https://res.cloudinary.com/dbbiz3kf5/image/upload/v1760518516/shopping_an6xun.webp",
    Product_Price:27,
    Product_discountedPrice:34,
    Product_Quantity:"500ml"


}
export default function Previousbuy(){


    return(
        <View style={Styles.mainview}>
            <View style={Styles.flexbox1}>
                <Text style={{fontWeight:"bold",fontSize:17}}>Your Previous Buy</Text>
                <Text>view All</Text>
            </View>
        <ScrollView  horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:10}} >
            <ProductCard prop={product} />
            <ProductCard prop={product} />
            <ProductCard prop={product} />
            <ProductCard prop={product} />

            
            
            </ScrollView>
            </View>
      
    )
}
const Styles=StyleSheet.create({
    flexbox1:{
        flexDirection:"row",
        justifyContent:"space-between"

    },
    mainview:{
        margin:10,
        
    }
})