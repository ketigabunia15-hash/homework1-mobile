import { FlatList, ActivityIndicator } from 'react-native';
import useProducts from '../hooks/useProducts';
import ProductCard from './ProductCard';


export default function ProductList() {
  const { products, loading } = useProducts();

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <ProductCard product={item} />}
      contentContainerStyle={{ padding: 16 }}
    />
  );
}
