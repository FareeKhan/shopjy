import { StyleSheet, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import HeaderBox from '../components/HeaderBox'
import CustomScreenView from '../components/CustomScreenView'
import SliderProductImage from '../components/SliderProductImage'
import { colorArray, height, kitchenProducts, sizeArray, width } from '../constants/data'
import CustomText from '../components/CustomText'
import StarRating from 'react-native-star-rating-widget';
import PriceSymbol from '../components/PriceSymbol'
import { fonts } from '../constants/fonts'
import { colors } from '../constants/color'
import TitleViewAll from '../components/TitleViewAll'
import OptionTabs from '../components/OptionTabs'
import QuantityCounter from '../components/QuantityCounter'
import BorderLine from '../components/BorderLine'
import ProductCardData from '../components/ProductCardData'
import PriceWithUsdValue from '../components/PriceWithUsdValue'
import Ionicons from 'react-native-vector-icons/Ionicons'
import CustomButton from '../components/CustomButton'
import { useDispatch } from 'react-redux'
import { productToCart } from '../redux/reducers/CartProduct'

const ProductDetailScreen = ({navigation, route }) => {
    const { productData } = route?.params || ''
        const dispatch = useDispatch()

    const filterImages = kitchenProducts?.map((item) => item?.image)
    const similarProduct = kitchenProducts?.filter((item) => item?.id != productData?.id)

    const [selectedColor, setSelectedColor] = useState('')
    const [selectedSize, setSelectedSize] = useState('')
    const [counter, setCounter] = useState(1)



    const handleCart = () => {

        const { id, title, image, price, discountPrice, usdEquivalent,description} = productData
        dispatch(productToCart({
            id,
            title,
            image,
            price,
            discountPrice,
            color: selectedColor,
            size: selectedSize,
            usdEquivalent,
            quantity: counter,
            description
        }))
        navigation.navigate('MyCartScreen')
    }


    return (
        <View style={{ flex: 1 }}>
            <CustomScreenView>
                <HeaderBox
                    title={'productDetail'}
                    share
                />

                <View style={styles.sliderWrapper}>
                    <SliderProductImage imagesArray={filterImages} />
                </View>


                <TitleViewAll title={productData?.title} xxxl semiBold mv={false} />

                <View style={{ marginTop: 10 }}>
                    <View style={{
                        flexDirection: "row", alignItems: "center", gap: 4,
                    }}>
                        <StarRating
                            rating={5}
                            starSize={25}
                            starStyle={{ marginHorizontal: 0 }}
                        />;
                        <CustomText xs medium translate={false}>(4.9)</CustomText>
                    </View>

                    <View style={{ flexDirection: "row", gap: 5, marginBottom: 15 }}>
                        <PriceWithUsdValue
                            price={productData?.discountPrice}
                            usdPrice={productData?.usdEquivalent}
                            smallSymbol
                            priceStyle={{ fontSize: 24 }}
                        />
                        <CustomText translate={false} style={{ textDecorationLine: "line-through", top: 5 }} light xl gray>{productData?.price} <PriceSymbol style={{ color: colors.gray19, fontSize: 16, fontFamily: fonts.light }} /> </CustomText>
                    </View>


                </View>
                <OptionTabs
                    data={productData?.colors}
                    title={'color'}
                    setSelectedItem={setSelectedColor}
                    selectedItem={selectedColor}

                />

                <OptionTabs
                    data={productData?.sizes}
                    title={'size'}
                    setSelectedItem={setSelectedSize}
                    selectedItem={selectedSize}
                />

                <QuantityCounter
                    counter={counter}
                    setCounter={setCounter}
                />

                <BorderLine centerLine mv />

                <TitleViewAll title={'description'} xxxl semiBold mv={false} />

                <CustomText style={{ marginVertical: 10, color: colors.gray3 }}>{productData?.description}</CustomText>

                <TitleViewAll title={'similarProducts'} xxxl semiBold mv={false} style={{ marginBottom: 10, marginTop: 20 }} />
                <ProductCardData
                    data={similarProduct}
                />


            </CustomScreenView>


            <View style={{ flexDirection: "row", borderTopWidth: 1, borderColor: colors.gray5, paddingTop: 20, zIndex: 999, gap: 15, alignItems: "center", backgroundColor: colors.white, position: "absolute", width: "100%", bottom: 0, height: 100, paddingHorizontal: 20, paddingBottom: 45 }}>
                <TouchableOpacity style={{ width: 50, height: 50, borderRadius: 50, alignItems: "center", justifyContent: "center", backgroundColor: colors.secondary }} >
                    <Ionicons name={'heart-outline'} color={colors.white} size={30} />
                </TouchableOpacity>


                <CustomButton
                    title={'addToCart'}
                    style={{ height: 50, width: "40%", borderRadius: 50 }}
                    textStyle={{ fontSize: 18 }}
                    onPress={handleCart}
                />
                <View style={{ marginLeft: "auto" }}>

                    <PriceWithUsdValue
                        price={productData?.discountPrice ? (productData?.discountPrice * counter) : (productData?.price * counter)}
                        priceStyle={{ fontSize: 25 }}
                        smallSymbol
                        usdPrice={productData?.usdEquivalent * counter}
                    />
                </View>

            </View>
        </View>
    )
}

export default ProductDetailScreen

const styles = StyleSheet.create({})