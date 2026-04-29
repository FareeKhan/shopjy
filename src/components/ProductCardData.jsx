import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import RemoteImage from './RemoteImage'
import { height, width } from '../constants/data'
import CustomText from './CustomText'
import BorderLine from './BorderLine'
import StarRating from 'react-native-star-rating-widget';

import PriceSymbol from './PriceSymbol'
import { fonts } from '../constants/fonts'
import { colors } from '../constants/color'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import { useNavigation } from '@react-navigation/native'
import { useDispatch, useSelector } from 'react-redux'
import { addToFavorites } from '../redux/reducers/AddFavorite'

const ProductCardData = ({ data }) => {
    const navigation = useNavigation()
    const favoriteItems = useSelector((state) => state?.favorite?.favorites)

    const dispatch = useDispatch()


    const handleFavorite = (item) => {
        const dataFav = {
            ...item,
            quantity:1
        }
        dispatch(addToFavorites(dataFav))
    }


    const renderItem = ({ item, index }) => {
    const isFavorite = favoriteItems?.some((i) => i?.id == item?.id)

        return (
            <TouchableOpacity style={styles.cardWrapper} activeOpacity={0.7} onPress={() => navigation.navigate('ProductDetailScreen', {
                productData: item
            })}>
                <RemoteImage
                    uri={item?.image}
                    style={styles.image}
                />

                <View style={styles.topRow}>
                    <TouchableOpacity 
                    onPress={() => handleFavorite(item)}
                    style={[
                        styles.heartBtn,
                        { backgroundColor: isFavorite ? colors.black : colors.white }
                    ]}>
                        <FontAwesome
                            name={isFavorite ? 'heart' : 'heart-o'}
                            size={15}
                            color={isFavorite ? colors.secondary : colors.gray20}
                        />
                    </TouchableOpacity>

                    <View style={[
                        styles.tag,
                        { backgroundColor: item?.isNew ? colors.secondary : colors.red }
                    ]}>
                        <CustomText xs medium style={{
                            color: item?.isNew ? colors.black : colors.white
                        }}>
                            {item?.tag}
                        </CustomText>
                    </View>
                </View>

                <View style={styles.cardContent}>

                    <CustomText style={styles.title}>
                        {item?.title}
                    </CustomText>

                    <BorderLine centerLine style={styles.borderLine} />

                    <View style={styles.ratingRow}>
                        <StarRating
                            rating={parseInt(item?.rating)}
                            starSize={18}
                            starStyle={{ marginHorizontal: 0 }}
                        />
                        <CustomText xxs translate={false}>
                            ({item?.reviewCount})
                        </CustomText>
                    </View>

                    <View style={styles.priceRow}>
                        <CustomText bold xl>{item?.discountPrice}</CustomText>
                        <PriceSymbol style={styles.priceSymbol} />
                        <CustomText style={styles.oldPrice} gray>
                            {item?.price}
                        </CustomText>
                    </View>

                    <CustomText style={styles.usdText} s translate={false}>
                        ≈ {item?.usdEquivalent} USD
                    </CustomText>
                </View>
            </TouchableOpacity>
        )
    }

    return (
        <View>
            <FlatList
                data={data}
                keyExtractor={(item, index) => index?.toString()}
                renderItem={renderItem}
                numColumns={2}
                columnWrapperStyle={styles.columnWrapper}
                contentContainerStyle={styles.listContainer}
            />
        </View>
    )
}

export default ProductCardData

const styles = StyleSheet.create({
    cardWrapper: {
        width: width / 2.25,
        marginHorizontal: 2,
        marginBottom: 1,
    },
    image: {
        width: width / 2.25,
        height: 180,
        borderBottomRightRadius: 0,
        borderBottomLeftRadius: 0,
    },
    topRow: {
        position: "absolute",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        paddingTop: 10,
        paddingHorizontal: 10,
    },
    heartBtn: {
        width: 25,
        height: 25,
        borderRadius: 50,
        alignItems: "center",
        justifyContent: "center",
    },
    tag: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 50,
    },
    cardContent: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 0.3 },
        shadowOpacity: 0.2,
        shadowRadius: 1,
        backgroundColor: colors.white,
        elevation: 9,
        paddingHorizontal: 10,
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        paddingBottom: 10,
        marginBottom: 5,
    },
    title: {
        marginTop: 10,
    },
    borderLine: {
        marginVertical: 10,
    },
    ratingRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    priceRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
        marginTop: 7,
        marginBottom: 3,
    },
    priceSymbol: {
        fontFamily: fonts.bold,
        fontSize: 16,
    },
    oldPrice: {
        textDecorationLine: 'line-through',
    },
    usdText: {
        color: colors.gray20,
    },
    columnWrapper: {
        justifyContent: "space-between",
    },
    listContainer: {
        gap: 10,
    }
})