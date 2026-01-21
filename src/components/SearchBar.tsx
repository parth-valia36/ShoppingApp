import { Fonts } from '@/theme/fonts';
import React from 'react';
import { TextInput, StyleSheet, View } from 'react-native';
import Options from '@/assets/svgs/options.svg';
import Search from '@/assets/svgs/search.svg';
interface Props {
  value: string;
  onChange: (t: string) => void;
}

export const SearchBar = ({ value, onChange }: Props) => (
  <View style={styles.container}>
    <Options />
    <View style={styles.inputContainer}>
      <Search />
      <TextInput
        placeholder="Search product"
        value={value}
        onChangeText={onChange}
        style={styles.input}
      />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    flex: 1,
  },
  inputContainer: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    paddingHorizontal: 20,
    height: 44,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    fontFamily: Fonts.regular,
    fontSize: 16,
  },
});
