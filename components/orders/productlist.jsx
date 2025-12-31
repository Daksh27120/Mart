import { StyleSheet, Text, View } from 'react-native'
import { useSelector } from 'react-redux'
const Productlist = () => {
  const order=useSelector(state=>state.order)

  return (
    <View>{!order.length==0?
      <Text>Productlist</Text>
        :<Text>fuck offf</Text>
        }
    </View>
  )
}

export default Productlist

const styles = StyleSheet.create({})