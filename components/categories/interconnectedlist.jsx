import ProductCard from "@/components/home/productcard";
import { useState } from 'react';
import {
  Dimensions,
  FlatList,
  ScrollView,
  StyleSheet,
  TouchableOpacity, // ✅ Import this, not "Touchable"
  View
} from 'react-native';
import CategoryCard from './categoryCard';
const product={
    product_name:"Amul toned Milk",
    Product_Images:"https://res.cloudinary.com/dbbiz3kf5/image/upload/v1760518516/shopping_an6xun.webp",
    Product_Price:27,
    Product_discountedPrice:34,
    Product_Quantity:"500ml"


}
const sections = [
  {
    title: 'Fruits',
    data: ['Apple', 'Banana', 'Orange', 'Mango', 'Grapes', 'Strawberry', 'Watermelon', 'Pineapple']
  },
  {
    title: 'Vegetables',
    data: ['Tomato', 'Potato', 'Onion', 'Carrot', 'Broccoli', 'Spinach', 'Cauliflower', 'Lettuce']
  },
  {
    title: 'Dairy',
    data: ['Milk', 'Cheese', 'Yogurt', 'Butter', 'Cream', 'Paneer']
  },
  {
    title: 'Beverages',
    data: ['Coffee', 'Tea', 'Juice', 'Soda', 'Water', 'Energy Drink', 'Smoothie']
  },
  {
    title: 'Snacks',
    data: ['Chips', 'Cookies', 'Crackers', 'Nuts', 'Popcorn', 'Pretzels', 'Trail Mix']
  },
  {
    title: 'Bakery',
    data: ['Bread', 'Croissant', 'Muffin', 'Bagel', 'Donut', 'Cake', 'Pastry']
  },
  {
    title: 'Meat',
    data: ['Chicken', 'Beef', 'Pork', 'Lamb', 'Fish', 'Turkey']
  },
  {
    title: 'Frozen',
    data: ['Ice Cream', 'Frozen Pizza', 'Frozen Vegetables', 'Frozen Meals', 'Popsicles']
  }
];

const { width } = Dimensions.get('window');

const interconnectedlist = () => {
  const [selected, setSelected] = useState(0);
  const current=sections[selected].data
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <ScrollView>
          {sections.map((section, index) => (
            <TouchableOpacity 
              key={index} // ✅ Add key prop
              onPress={() => setSelected(index)}
              style={[styles.card,selected== index && styles.selected]} // ✅ Add onPress handler
            >
              <CategoryCard title={section.title}/>
              {index==selected && <View style={styles.selectedIndi}></View>}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      <View>
        <FlatList 
        key={selected}
        data={current}
        numColumns={2}
        keyExtractor={(item,index)=>item+index}
        renderItem={({item})=>(
          <View style={styles.productcard}>
          <ProductCard prop={product}/></View>
        )}
        contentContainerStyle={{gap:10,}}
        showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
}

export default interconnectedlist;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row"
  },
  card:{
  backgroundColor:"#f0eded"

  },

  selected:{
    backgroundColor:"white"
  },
  selectedIndi:{
    position:"absolute",
    left:0,
    top:0,
    borderRadius:10,
    height:"100%",
    width:10,
    backgroundColor:"blue"
  },
  left: {
    width: width * 0.25,
    marginRight:8
  },
 productcard:{margin:5}
});