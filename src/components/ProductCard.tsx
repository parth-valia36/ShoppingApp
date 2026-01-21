import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import FastImage from 'react-native-fast-image';
import { Product } from '../types/product';
import { Fonts } from '@/theme/fonts';
import { HeartIcon } from '@/assets/svgs/Tabs';
import content from '../declarations';

interface Props {
  product: Product;
  onPress: () => void;
}

export const ProductCard = ({ product, onPress }: Props) => {
  const [liked, setLiked] = useState(false);

  const handleFavoriteToggle = () => {
    setLiked(!liked);
  };
  return (
    <TouchableOpacity activeOpacity={0.8} style={styles.card} onPress={onPress}>
      <TouchableOpacity style={styles.wishlist} onPress={handleFavoriteToggle}>
        <HeartIcon
          fill={liked ? '#FF0000' : '#000000'}
          width={20}
          height={20}
        />
      </TouchableOpacity>

      <FastImage
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="contain"
      />
      <View style={styles.contentContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {product.title}
        </Text>

        <Text numberOfLines={2} style={styles.desc}>
          {product.description}
        </Text>

        <Text style={styles.price}>${product.price}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: 18,
    padding: 15,
  },
  wishlist: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 1,
  },
  image: {
    height: 120,
    marginTop: 16,
  },
  contentContainer: { gap: 7, marginTop: 16 },
  title: {
    fontFamily: Fonts.bold,
    fontSize: 16,
  },
  desc: {
    fontFamily: Fonts.regular,
    fontSize: 13,
    color: '#7C7A7A',
    lineHeight: 16,
  },
  price: {
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
});
