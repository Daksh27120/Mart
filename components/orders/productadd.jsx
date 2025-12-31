import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addOrder, Decreasequantity, updatequantity } from '../../store/ordercounter';

const temporder = {
  id: 1,
  quantity: 1,
};

const ProductAdd = () => {
  const dispatch = useDispatch();
  const order = useSelector((state) =>
    state.order.find(order => order.id === temporder.id)
  );

  const handleAdd = () => {
    dispatch(addOrder(temporder));
  };

  const increas = (id) => {
    dispatch(updatequantity({ id }));
  };

  const decreas = (id) => {
    dispatch(Decreasequantity({ id }));
  };

  return (
    <View style={styles.counterContainer}>
      {!order ? (
        <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
          <Text style={styles.addTxt}>Add</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.counterRow}>
          <TouchableOpacity style={styles.circleBtn} onPress={() => decreas(order.id)}>
            <Ionicons name="remove" size={24} color="#2675EC" />
          </TouchableOpacity>
          <View style={styles.quantityBox}>
            <Text style={styles.quantityTxt}>{order.quantity}</Text>
          </View>
          <TouchableOpacity style={styles.circleBtn} onPress={() => increas(order.id)}>
            <Ionicons name="add" size={24} color="#2675EC" />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  counterContainer: {
    // alignItems: 'center',
    // marginVertical: 12,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circleBtn: {
    backgroundColor: '#F1F6FB',
    borderRadius: 8,
    padding: 1,
    marginHorizontal: 8,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 1,
    borderWidth: 1,
    borderColor: '#E3E6ED',
  },
  quantityBox: {
    minWidth: 36,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  quantityTxt: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#273245',
  },
  addBtn: {
    backgroundColor: '#2675EC',
    width:80,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  addTxt: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14
  }
});

export default ProductAdd;
