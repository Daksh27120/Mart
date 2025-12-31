import AntDesign from '@expo/vector-icons/AntDesign'
import { Image } from 'expo-image'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import ProductAdd from '../../components/orders/productadd'

const product={
    product_name:"Amul toned Milk",
    Product_Images:"https://res.cloudinary.com/dbbiz3kf5/image/upload/v1760518516/shopping_an6xun.webp",
    Product_Price:27,
    Product_discountedPrice:34,
    Product_Quantity:"500ml",
    product_description:"it is an amazing milk"


}
const width=Dimensions.get("window").width

const ProductDetails = () => {
const router=useRouter()
    const id =useLocalSearchParams().id
  return (
    <SafeAreaView>
    <View style={{padding:10}}>
        <TouchableOpacity style={styles.close} onPress={()=>router.back()} ><AntDesign name="close" size={24} color="black" /></TouchableOpacity>

      <Image source={product.Product_Images} style={styles.productImage}/>
      <Text style={styles.title}>{product.product_name}</Text>
      <View style={styles.quantitycontainer}>
        <Text>{product.Product_Quantity}</Text>
        <ProductAdd/></View>
         <View>
        <Text style={styles.title}>Details</Text>
        <Text>{product.product_description}</Text>
      </View>
    </View></SafeAreaView>
  )
}

export default ProductDetails

const styles = StyleSheet.create({
  productImage:{
    width:"100%",
    height:300
  },
  close:{
    position:"absolute",
    top:10,
    left:10,
    zIndex:1,
    padding:5,
    backgroundColor:"white",
    borderRadius:50
  },
  title:{
    fontSize:24,
    fontWeight:"bold"
  },
  quantitycontainer:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    marginVertical:20,
  },
  quantity_text:{
    fontSize:12
  }

})