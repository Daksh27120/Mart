

import { Image } from 'expo-image'
import { StyleSheet, Text, View } from 'react-native'

const CategoryCard = ({title}) => {
    const url="https://res.cloudinary.com/dbbiz3kf5/image/upload/v1761124092/Untitled-removebg-preview_mo6t0p.png"
  return (
    <View style={styles.card}>
      <Image source={{uri:url}} style={styles.image} />
      <Text>{title}</Text>
    </View>
  )
}

export default CategoryCard

const styles = StyleSheet.create({
  card:{padding:5,
    borderRadius:10,
  flexDirection:"column",
  alignItems:"center",
  justifyContent:"center",
},
  image:{
    width:50,
    height:50
   
  }
})

