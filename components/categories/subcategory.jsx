import { Image } from 'expo-image'
import { StyleSheet, Text, View } from 'react-native'
 

const Subcategory = ({url="https://res.cloudinary.com/dbbiz3kf5/image/upload/v1761124092/Untitled-removebg-preview_mo6t0p.png",title}) => {
  return (
    <View style={styles.MainView}>
        <View style={styles.imageview}>
        <Image source={url} style={styles.image} />
        </View>
      <Text>{title}</Text>
    </View>
  )
}

export default Subcategory

const styles = StyleSheet.create({
    MainView:{
        justifyContent:"center",
        alignItems:"center"
    },
    imageview:{
        borderRadius:10,
        backgroundColor:"gray"
    },
    image:{
        width:70,
        height:70
    }
})