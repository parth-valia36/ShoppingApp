import { useCartStore } from '@/store/cartStore';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import FastImage from 'react-native-fast-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './styles';
import { HeartIcon } from '@/assets/svgs/Tabs';
import BackIcon from '@/assets/svgs/back.svg';
import { Rating } from 'react-native-ratings';

export const ProductDetailScreen = ({ route, navigation }: any) => {
  const { product } = route.params;
  const addItem = useCartStore(s => s.addItem);
  const insets = useSafeAreaInsets();
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [liked, setLiked] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleFavorite = () => {
    setLiked(!liked);
  };

  const sliderImages = Array(5).fill(product.image);

  const DESC_LIMIT = 140;

  const descriptionTxt = expanded
    ? product.description
    : product.description.slice(0, DESC_LIMIT) + '...';

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <View style={styles.heroCircle} />
        <View style={[styles.heroHeader, { paddingTop: insets.top }]}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <BackIcon />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleFavorite}>
            <HeartIcon fill={liked ? '#FF0000' : 'white'} />
          </TouchableOpacity>
        </View>

        <FastImage
          source={{ uri: selectedImage }}
          resizeMode="contain"
          style={styles.heroImage}
        />
      </View>

      <FlatList
        data={sliderImages}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, i) => i.toString()}
        style={styles.thumbnailList}
        contentContainerStyle={styles.thumbnailList}
        renderItem={({ item }) => {
          const isActive = item === selectedImage;
          return (
            <TouchableOpacity
              style={[
                styles.thumbnailWrapper,
                isActive && styles.thumbnailActive,
              ]}
              onPress={() => setSelectedImage(item)}
            >
              <FastImage source={{ uri: item }} style={styles.thumbnail} />
            </TouchableOpacity>
          );
        }}
      />

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.price}>${product.price}</Text>
        </View>

        <Text style={styles.productName}>{product.title}</Text>
        <View style={styles.divider} />

        <Text style={styles.description}>{descriptionTxt}</Text>
        <TouchableOpacity onPress={() => setExpanded(p => !p)}>
          <Text style={styles.readMore}>
            {expanded ? 'Read less' : 'Read more'}
          </Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <Text style={styles.subheading}>Rating</Text>
        <View style={styles.ratingRow}>
          <Rating readonly startingValue={4} imageSize={22} />
          <Text style={styles.ratingCount}>({product.rating.count})</Text>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => addItem(product)}
        >
          <Text style={styles.addButtonText}>ADD TO CART</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
