import { Fonts } from "@/theme/fonts";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container:{ flex: 1 },
    contentContainer:{ paddingTop:20, paddingHorizontal: 20, },
    headerContainer:{
        paddingVertical: 20,
        flexDirection: 'row',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 10,
    },
    headerTitle:{
        fontSize: 30,
        fontFamily: Fonts.bold,
        marginBottom: 7
    },
    headerProductsCount: {
        fontSize: 16,
        fontFamily: Fonts.regular
    },
    listWrapper: { gap: 15, marginBottom: 15 }
})