import { StyleSheet, Image, FlatList, Pressable } from 'react-native';
import products from '../products';

const ProductsScreen = ({ navigation }) => {

  const navigation = useNavigation();
  return (
    <FlatList
      data={products}
      numColumns={2}
      key={2}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => navigation.navigate('Product Detail', { id: item.id })}
          style={styles.itemContainer}
        >
          <Image source={{ uri: item.image }} style={styles.image} />
        </Pressable>
      )}
    />
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    flex: 1,
    maxWidth: '50%',
    padding: 1,
  },
  image: {
    width: '100%',
    aspectRatio: 1,
  },
});

export default ProductsScreen;