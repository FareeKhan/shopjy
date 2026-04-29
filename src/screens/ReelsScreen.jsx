// import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
// import React, { useState } from 'react'
// import CustomScreenView from '../components/CustomScreenView'
// import Video from 'react-native-video';
// import CustomText from '../components/CustomText';
// import { colors } from '../constants/color';
// import FontAwesome from 'react-native-vector-icons/FontAwesome'
// import Feather from 'react-native-vector-icons/Feather'
// import Fontisto from 'react-native-vector-icons/Fontisto'
// import CustomButton from '../components/CustomButton';

// const { height } = Dimensions.get('screen')

// const ReelsScreen = () => {
//     const [expanded, setExpanded] = useState(false);


//     const descText = "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Earum ab quos et odit minima ducimus totam nihil quia, sed ex beatae ratione illum nulla repudiandae, ipsa id, alias non iure."
//     return (
{/* <View style={{ flex: 1 }}>
    <Video
        source={require('../assets/girl.mp4')}
        style={{ width: '100%', height }}
        controls
    // repeat

    />


    <View style={{ backgroundColor: "#00000060", flex: 1, zIndex: 100, position: "absolute", width: "90%", top: 60, left: 20, padding: 10, borderRadius: 10 }}>
        <CustomText medium style={{ fontSize: 16, color: colors.white }}>Coffee dallah black color mate</CustomText>
        <View style={{}}>
            <CustomText translate={false} numberOfLines={expanded ? undefined : 2} style={{ color: colors.white }}>{expanded ? descText : descText?.split(' ')?.slice(0, 13)?.join(' ') + '...'}
                <TouchableOpacity activeOpacity={0.7} style={{ alignItems: "center", }} onPress={() => setExpanded(!expanded)}>
                    <CustomText style={{ top: 2, color: colors.white, textDecorationLine: "underline", fontSize: 12 }}>{expanded ? "viewLess" : "ViewMore"}</CustomText>
                </TouchableOpacity>
            </CustomText>

        </View>
    </View>



    <View style={{ gap: 20, position: "absolute", bottom: 100, right: 10 }}>
        <TouchableOpacity style={{ alignItems: "center", }} activeOpacity={0.5} >
            <FontAwesome name={'heart-o'} size={25} color={colors.white} />
        </TouchableOpacity>

        <TouchableOpacity style={{ alignItems: "center", }} activeOpacity={0.5}>
            <Feather name={'send'} size={25} color={colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={{ alignItems: "center", }} activeOpacity={0.5}>
            <Fontisto name={'comment'} size={25} color={colors.white} />
        </TouchableOpacity>
    </View>

    <TouchableOpacity activeOpacity={0.7} style={{ position: "absolute", height: 45, marginHorizontal: 10, borderRadius: 7, alignItems: "center", justifyContent: "center", paddingHorizontal: 20, backgroundColor: colors.black, bottom: 20 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", width: "100%", }}>
            <CustomText style={{ color: colors.white }}>
                AED 1, 190
            </CustomText>

            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                <Feather name={'shopping-bag'} size={18} color={colors.white} />
                <CustomText style={{ color: colors.white }}>addToCart</CustomText>
            </View>
        </View>
    </TouchableOpacity>
</View> */}
//     )
// }

// export default ReelsScreen

// const styles = StyleSheet.create({})



import { Dimensions, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import CustomScreenView from '../components/CustomScreenView'
import Video from 'react-native-video';
import CustomText from '../components/CustomText';
import { colors } from '../constants/color';
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import Feather from 'react-native-vector-icons/Feather'
import Ionicons from 'react-native-vector-icons/Ionicons'
import Fontisto from 'react-native-vector-icons/Fontisto'
import CustomButton from '../components/CustomButton';
import { productToCart } from '../redux/reducers/CartProduct';
import { useDispatch } from 'react-redux';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import PriceWithUsdValue from '../components/PriceWithUsdValue';
import { width } from '../constants/data';

const { height } = Dimensions.get('screen')

const ReelsScreen = () => {
    const isScreenFocused = useIsFocused();
    const [screenKey, setScreenKey] = useState(0);
    const [expanded, setExpanded] = useState(false);
    const dispatch = useDispatch()
    const navigation = useNavigation()
    const [currentIndex, setCurrentIndex] = useState(0);
    const descText = "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Earum ab quos et odit minima ducimus totam nihil quia, sed ex beatae ratione illum nulla repudiandae, ipsa id, alias non iure."

    React.useEffect(() => {
        if (!isScreenFocused) {
            setCurrentIndex(null);
            setScreenKey(prev => prev + 1); // 🔥 force re-render
        }
    }, [isScreenFocused]);


    const product = {
        id: 'k1',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl-jiiIiAe_WilZoS97_apw7W0GPxskPNxyw&s',
        tag: 'Sale',
        tagType: 'danger',
        isNew: false,
        title: 'Granite Non-Stick',
        rating: 5,
        reviewCount: 42,
        price: 12000,
        discountPrice: 8500,
        currency: 'SYP',
        usdEquivalent: '60.00',
        isFavorite: true,
        description: "High-quality wireless headphones with active noise cancellation. Up to 30 hours of battery life with clear high-definition sound. Perfect for music and calls.",
        colors: [
            { color: '#000000', label: 'Black' },
            { color: '#808080', label: 'Gray' },
            { color: '#C0C0C0', label: 'Silver' }
        ],
        sizes: ['L', 'XL', 'XXL']
    };
    
    const handleCart = () => {
        const { id, title, image, price, discountPrice, usdEquivalent, description } = product
        dispatch(productToCart({
            id,
            title,
            image,
            price,
            discountPrice,
            color: 'black',
            size: 'L',
            usdEquivalent,
            quantity: 1,
            description
        }))
        navigation.navigate('MyCartScreen')
        setCurrentIndex(null)
    }


    const viewConfigRef = React.useRef({
        viewAreaCoveragePercentThreshold: 80
    });

    const onViewRef = React.useRef(({ viewableItems }) => {
        if (viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index);
        }
    });


    const RenderVideoList = ({ item, index }) => {
        const isFocused = index === currentIndex;
        return (
            <View style={{ flex: 1 }}>
                <Video
                    key={screenKey}
                    source={index == 0 ? { uri: "https://www.w3schools.com/html/mov_bbb.mp4" } : require('../assets/naat.mp4')}
                    style={{ width: '100%', height: height - 82 }}
                    controls
                    paused={!isFocused || !isScreenFocused}
                />

                <View style={{ backgroundColor: "#00000060", flex: 1, zIndex: 100, position: "absolute", width: "90%", top: 60, left: 20, padding: 10, borderRadius: 10 }}>
                    <CustomText medium style={{ fontSize: 16, color: colors.white }}>Coffee dallah black color mate</CustomText>
                    <View style={{}}>
                        <CustomText translate={false} numberOfLines={expanded ? undefined : 2} style={{ color: colors.white }}>{expanded ? descText : descText?.split(' ')?.slice(0, 13)?.join(' ') + '...'}
                            <TouchableOpacity activeOpacity={0.7} style={{ alignItems: "center", }} onPress={() => setExpanded(!expanded)}>
                                <CustomText style={{ top: 2, color: colors.white, textDecorationLine: "underline", fontSize: 12 }}>{expanded ? "viewLess" : "ViewMore"}</CustomText>
                            </TouchableOpacity>
                        </CustomText>
                    </View>
                </View>

                <View style={{ gap: 20, position: "absolute", bottom: 120, right: 10 }}>
                    <TouchableOpacity style={{ alignItems: "center", }} activeOpacity={0.5} >
                        <FontAwesome name={'heart-o'} size={25} color={colors.white} />
                    </TouchableOpacity>

                    <TouchableOpacity style={{ alignItems: "center", }} activeOpacity={0.5}>
                        <Feather name={'send'} size={25} color={colors.white} />
                    </TouchableOpacity>
                    <TouchableOpacity style={{ alignItems: "center", }} activeOpacity={0.5}>
                        <Fontisto name={'comment'} size={25} color={colors.white} />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity onPress={handleCart} activeOpacity={0.7} style={{ position: "absolute", height: 69, marginHorizontal: 10, borderRadius: 7, alignItems: "center", justifyContent: "center", paddingHorizontal: 20, backgroundColor: '#F7FAFD', bottom: 40 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", width: "100%", }}>
                        <PriceWithUsdValue
                            price={'3,555'}
                            priceStyle={{ fontSize: 26 }}
                            smallSymbol
                            usdPrice={'25'}
                            usdRight
                        />

                        <CustomButton
                            onPress={() => navigation.navigate('ProductDetailScreen', {
                                productData: product
                            })}
                            title={'viewProduct'}
                            style={{ width: "45%", height: 50 }}
                            textStyle={{ fontSize: 18 }}
                        />

                        <TouchableOpacity style={styles.cartBtn} onPress={() => handleCart()}>
                            <Ionicons name={'cart-outline'} size={30} color={colors.white} />
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>


            </View>
        )
    }

    return (
        <FlatList
            data={[1, 2, 3]}
            keyExtractor={(item, index) => index?.toString()}
            renderItem={RenderVideoList}
            initialNumToRender={5}
            windowSize={2}
            pagingEnabled
            onViewableItemsChanged={onViewRef.current}
            viewabilityConfig={viewConfigRef.current}
        />
    )
}

export default ReelsScreen

const styles = StyleSheet.create({

    cartBtn: {
        width: 50,
        height: 50,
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
})