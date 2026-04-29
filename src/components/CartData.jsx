import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import RemoteImage from './RemoteImage'
import CustomText from './CustomText'
import PriceSymbol from './PriceSymbol'
import { fonts } from '../constants/fonts'
import { colors } from '../constants/color'
import Feather from 'react-native-vector-icons/Feather'
import Ionicons from 'react-native-vector-icons/Ionicons'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import { useDispatch, useSelector } from 'react-redux'
import { decrementQuanity, incrementQuanity, productToCart, removeCartProduct } from '../redux/reducers/CartProduct'
import EmptyData from './EmptyData'
import ShadowWrapper from './ShadowWrapper'
import { addToFavorites } from '../redux/reducers/AddFavorite'

const CartData = ({ data, removeCounter = true, isFavorite }) => {

    const dispatch = useDispatch()

    console.log('datadata', data)
    const handleDecrement = (id) => {
        dispatch(decrementQuanity(id))
    }

    const handleIncrement = (id) => {
        dispatch(incrementQuanity(id))
    }

    const handleDelete = (id) => {
        dispatch(removeCartProduct(id))

    }


    const handleFavorite = (item) => {
        dispatch(addToFavorites(item))
    }

    const handleCart = (item) => {

        const { id, title, image, price, discountPrice, usdEquivalent, description } = item
        dispatch(productToCart({
            id,
            title,
            image,
            price,
            discountPrice,
            color: 'red',
            size: 'M',
            usdEquivalent,
            quantity: 1,
            description
        }))
        navigation.navigate('MyCartScreen')
    }


    const renderItem = ({ item, index }) => {
        // const isFavorite = favoriteItems?.some((i) => i?.id == item?.id)

        return (
            <View style={styles.container}>
                <RemoteImage
                    uri={item?.image}
                    style={styles.image}
                />

                <View>
                    <CustomText bold xl>{item?.title}</CustomText>

                    <View style={styles.priceRow}>
                        <CustomText bold xl>{item?.discountPrice}</CustomText>
                        <PriceSymbol style={styles.priceSymbol} />
                        <CustomText style={styles.oldPrice} gray>{item?.price}</CustomText>
                    </View>

                    <CustomText style={styles.usdText} s translate={false}>
                        ≈ {item?.usdEquivalent} USD
                    </CustomText>
                    {
                        removeCounter &&
                        <View style={styles.qtyRow} >
                            <TouchableOpacity style={styles.qtyBtn} onPress={() => handleDecrement(item?.id)}>
                                <Feather name={'minus'} />
                            </TouchableOpacity>

                            <CustomText>{item?.quantity}</CustomText>

                            <TouchableOpacity style={styles.qtyBtn} onPress={() => handleIncrement(item?.id)} >
                                <Feather name={'plus'} />
                            </TouchableOpacity>
                        </View>
                    }

                </View>

                {
                    removeCounter &&
                    <View style={styles.rightActions}>


                        <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(item?.id)}>
                            <Ionicons name={'trash-outline'} size={20} color={colors.red} />
                        </TouchableOpacity>


                    </View>
                }

                {
                    isFavorite &&
                    <View style={styles.rightActions}>

                        <TouchableOpacity style={styles.cartBtn} onPress={() => handleFavorite(item)}>
                            <FontAwesome
                                name={'heart'}
                                size={15}
                                color={colors.red}
                            />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.cartBtn} onPress={() => handleCart(item)}>
                            <Ionicons name={'cart-outline'} size={20} color={colors.white} />
                        </TouchableOpacity>
                    </View>
                }

            </View>
        )
    }

    return (
        <View>
            <FlatList
                data={data}
                keyExtractor={(item, index) => index?.toString()}
                renderItem={renderItem}
                contentContainerStyle={styles.listContainer}
                ListEmptyComponent={<EmptyData
                    imagePath={require('../assets/images/emptyCart.png')}
                    title={'nextChoice'}
                    colorText={'here'}
                    subTitle={'withEasily'}
                    semiBold={true}
                    style={{ width: "80%" }}
                    button
                />}
            />
        </View>
    )
}

export default CartData

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        gap: 12,
        borderWidth: 1,
        padding: 12,
        paddingBottom: 16,
        borderColor: colors.gray5,
        borderRadius: 12,
        backgroundColor: colors.white
    },
    image: {
        width: 80,
        height: 80
    },
    priceRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
        marginTop: 7,
        marginBottom: 3
    },
    priceSymbol: {
        fontFamily: fonts.bold,
        fontSize: 16
    },
    oldPrice: {
        textDecorationLine: 'line-through'
    },
    usdText: {
        color: colors.gray20
    },
    qtyRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginBottom: 10,
        marginTop: 5
    },
    qtyBtn: {
        width: 30,
        height: 28,
        borderRadius: 50,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        backgroundColor: colors.white,
        elevation: 5,
        alignItems: "center",
        justifyContent: "center"
    },
    rightActions: {
        marginLeft: "auto",
        gap: 12
    },
    deleteBtn: {
        width: 32,
        height: 32,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        backgroundColor: colors.red1,
        elevation: 5,
        alignItems: "center",
        justifyContent: "center"
    },
    cartBtn: {
        width: 32,
        height: 32,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        backgroundColor: colors.secondary,
        elevation: 5,
        alignItems: "center",
        justifyContent: "center"
    },
    listContainer: {
        gap: 10,
        marginBottom: 15
    }
})