import { Image } from "expo-image";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function ProductCard({ prop }) {
  return (
    <Link href={`/products/${2}`}>
    <View style={styles.product}>
      <Image
  source={{ uri: prop.Product_Images }}
  style={styles.image}
/>
<View style={styles.secondview}>
      <Text style={styles.title}>{prop.product_name}</Text>
      <Text style={styles.Quantity}>{prop.Product_Quantity}</Text>

      <Text style={styles.price}>₹ {prop.Product_Price}</Text>
      <Text style={styles.discounted}>₹ {prop.Product_discountedPrice}</Text>
      </View>
    </View>
    </Link>
  );
}
const styles=StyleSheet.create({
  product:{
    backgroundColor:"white",
    borderColor:"gray",
    borderRadius:10,    
    borderWidth:1,
    width:120,
        
    
  },
  image:{
    width:"100%",
    height:120,
    marginBottom:10,
    borderRadius:10,
  },
  secondview:{
marginLeft:10
  },
  title:{
    fontWeight:"600",
    marginBottom:10

  },
  price:{
    fontSize:17,
    marginBottom:2,
    fontWeight:"bold"

  },
  discounted:{

    color:"gray",
    textDecorationLine:"line-through",
    marginBottom:10,
    
  },
  Quantity:{
    color:"gray",
   
  }
})