import { Image } from 'expo-image'
import { StyleSheet, View } from 'react-native'
import Ordercounter from './ordercounter'
const orders={
    title:"Furboun Paneer",
    unit:"200gm",
    Quantity:1,
    price:26,
    imgurl:"https://res.cloudinary.com/dbbiz3kf5/image/upload/v1760518516/shopping_an6xun.webp"
}
const Ordercard = ({order=orders}) => {
  return (
    <View>
    <View>
        <Image source={orders.imgurl}/>


    </View>
    <View>
        <View>title</View>
        <View>price and qunatity</View>
    </View>
    <View><Ordercounter id={1}/></View>
    </View>
  )
}

export default Ordercard

const styles = StyleSheet.create({})