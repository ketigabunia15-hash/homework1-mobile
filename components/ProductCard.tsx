import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Product } from '../hooks/useProducts';

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <Text style={styles.title} numberOfLines={2}>
        {product.title}
      </Text>

      <Text style={styles.price}>{product.price} ₾</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>ყიდვა</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 220,
    resizeMode: 'contain',
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  price: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#7B5CFA',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
