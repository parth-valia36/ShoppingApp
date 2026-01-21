import { Fonts } from "@/theme/fonts";
import { Dimensions, StyleSheet } from "react-native";
const { width } = Dimensions.get('window')

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  hero: {
    height: 420,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    alignItems: 'center',
  },
  heroCircle:{
        position: 'absolute',
        height: 595,
        width: 595,
        backgroundColor: '#000',
        borderRadius: 299,
        top: '-80%',
    },
  heroHeader: {
    width: '100%',
    paddingHorizontal: 20,
    paddingTop: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  icon: {
    color: '#FFF',
    fontSize: 22,
  },
  heroImage: {
    width: width * 0.85,
    height: 260,
    marginTop: 20,
  },
  thumbnailList: {
    paddingHorizontal: 16,
    maxHeight: 70
  },
  thumbnailWrapper: {
    width: 70,
    height: 70,
    borderRadius: 14,
    backgroundColor: '#FFF',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  thumbnailActive: {
    borderColor: '#000',
  },
  thumbnail: {
    width: 56,
    height: 56,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productName: {
    fontSize: 16,
    fontFamily: Fonts.medium,
    marginTop: 5,
  },
   category: {
    fontFamily: Fonts.bold,
    fontSize: 20,
    textTransform: 'capitalize'
  },
  price:{
     fontFamily: Fonts.medium,
    fontSize: 20,
  },
  subheading: {
    fontFamily: Fonts.medium,
    fontSize: 15,
  },
  description: {
    fontSize: 16,
    color: '#000000',
    fontFamily: Fonts.regular,
    textTransform:'capitalize'
  },
  readMore: {
    marginTop: 6,
    fontFamily: Fonts.bold,
  },
  divider: {
    height: 1,
    backgroundColor: '#D8D8DD',
    marginVertical: 10,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  stars: {
    fontSize: 18,
    color: '#F5C518',
  },
  ratingCount: {
    marginLeft: 8,
    color: '#666',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    backgroundColor: '#FFF',
  },
  addButton: {
    backgroundColor: '#000',
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#FFF',
    fontFamily: Fonts.bold,
    fontSize: 16,
  },
})
