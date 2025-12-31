import { useState } from 'react'
import { Dimensions, Pressable, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useSelector } from 'react-redux'
import Productlist from '../../components/orders/productlist'

  const scwidth=Dimensions.get("window").width

const Orders = () => {
  const [selected, setselected] = useState(0)
  const order=useSelector(state=>state.order)

  return (
      <SafeAreaView style={{flex:1}}>
        <View style={styles.container}>
          <Text style={styles.title}>My Orders</Text>
          <View style={styles.ordercontainer}>
            <Pressable onPress={() => setselected(0)}><View style={ [selected==0?styles.selectedordersub:styles, styles.ordersub] }><Text style={selected == 0 ? styles.selectedtext : styles.ordertext}>Cart</Text></View></Pressable>
            <Pressable onPress={() => setselected(1)}><View style={ [selected==1?styles.selectedordersub:styles, styles.ordersub] }><Text style={selected == 1 ? styles.selectedtext : styles.ordertext}>Order</Text></View></Pressable>
          </View>
          <View>
            {selected==0&&<Productlist/>}
          </View>
        </View>

      </SafeAreaView>
  )
}

export default Orders

const styles = StyleSheet.create({
  title: {
    fontSize: 26,
    fontWeight: "bold"
  },
  container: {
    padding: 10,
  },
  ordercontainer: {
    flexDirection: "row",
    width: scwidth,
    

  },
  ordersub:{width:scwidth*0.5,
  alignItems:"center"
  },
  ordertext: {
    fontSize: 17,

  },
  selectedtext: {
    fontSize: 17,
    fontWeight: "600",

    color: "blue",
  },
  selectedordersub:{
borderBottomColor:"blue",
borderBottomWidth:2
  }

})