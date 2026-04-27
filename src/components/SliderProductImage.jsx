import { Dimensions, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useRef, useState } from 'react'
import { productsArray } from '../constants/data'
import RemoteImage from './RemoteImage'
import CustomText from './CustomText'
import { colors } from '../constants/color'
const { width } = Dimensions.get('screen')

const SliderProductImage = ({ imagesArray }) => {

    const flatListRef = useRef(null)
    const [currentIndex, setCurrentIndex] = useState(1)

    const onScroll = (e) => {
        const index = Math.round(e.nativeEvent.contentOffset.x / width)
        setCurrentIndex(index + 1)
    }


    const renderItem = ({ item, index }) => {
        console.log('itemitem', item)
        return (
            <View style={{}}>
                <RemoteImage
                    uri={item?.image || item}
                    style={{ width: width - 30, height: 350, borderRadius: 10 }}
                />
            </View>
        )
    }

    return (
        <View>
            <FlatList
                ref={flatListRef}
                data={imagesArray}
                keyExtractor={(item, index) => index?.toString()}
                renderItem={renderItem}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={onScroll}
                contentContainerStyle={{ marginTop: 20 }}


            />

            <View style={{ backgroundColor: colors.black, top: -40, zIndex: 100, paddingHorizontal: 10, borderRadius: 50, paddingVertical: 5, alignSelf: "flex-end", marginRight: 15 }}>
                <CustomText translate={false} style={{ color: colors.white, fontSize: 13 }}>{currentIndex + '/' + imagesArray?.length}</CustomText>
            </View>
        </View>
    )
}

export default SliderProductImage

const styles = StyleSheet.create({})