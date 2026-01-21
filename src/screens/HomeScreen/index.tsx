import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import { SearchBar } from '@/components/SearchBar';
import { ProductCard } from '@/components/ProductCard';
import { Product } from '@/types/product';
import { fetchProducts } from '@/api/products';
import { SafeAreaView } from 'react-native-safe-area-context';
import Filter from '@/assets/svgs/filter.svg';
import { styles } from './styles';

export const HomeScreen = ({ navigation }: any) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const fetchAllProducts = async () => {
    const data = await fetchProducts();
    setProducts(data);
  };

  const filtered = products.filter(
    p =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()),
  );

  const paginate = (data: Product[], page: number, size: number) =>
    data.slice(0, page * size);

  const data = paginate(filtered, page, 10);

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <View style={styles.contentContainer}>
        <SearchBar value={search} onChange={setSearch} />
        <View
          style={styles.headerContainer}
        >
          <View>
            <Text style={styles.headerTitle}>Sneakers</Text>
            <Text style={styles.headerProductsCount}>{`${filtered.length} products found`}</Text>
          </View>
          <Filter />
        </View>
        <FlatList
          data={data}
          numColumns={2}
          keyExtractor={i => i.id.toString()}
          onEndReached={() => setPage(p => p + 1)}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={styles.listWrapper}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() =>
                navigation.navigate('ProductDetail', { product: item })
              }
            />
          )}
          ListEmptyComponent={<ActivityIndicator color={'#BE8AFF'} size="large"/>}
        />
      </View>
    </SafeAreaView>
  );
};
