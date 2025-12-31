import { StyleSheet, Text, View } from 'react-native';

const Ordercounter = ({id}) => {
    const dispatch = useDispatch();
  const order = useSelector((state) =>
    state.order.find(order => order.id === id)
  );

  

  const increas = (id) => {
    dispatch(updatequantity({ id }));
  };

  const decreas = (id) => {
    dispatch(Decreasequantity({ id }));
  };
  return (<>   
  {order&&   <View style={styles.counterRow}>
          <TouchableOpacity style={styles.circleBtn} onPress={() => decreas(order.id)}>
            <Ionicons name="remove" size={24} color="#2675EC" />
          </TouchableOpacity>
          <View style={styles.quantityBox}>
            <Text style={styles.quantityTxt}>{order.quantity}</Text>
          </View>
          <TouchableOpacity style={styles.circleBtn} onPress={() => increas(order.id)}>
            <Ionicons name="add" size={24} color="#2675EC" />
          </TouchableOpacity>
        </View>}
  </>

  )
}

export default Ordercounter

const styles = StyleSheet.create({  counterRow: {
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
  },})