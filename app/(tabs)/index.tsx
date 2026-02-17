import { View, StyleSheet } from 'react-native';
import ProductList from '../../components/ProductList';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ProductList />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

