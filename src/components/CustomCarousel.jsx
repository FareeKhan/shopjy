import React, { useState, useCallback } from 'react';
import {
    Dimensions,
    I18nManager,
    StyleSheet,
    View,
} from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { carouselData, height } from '../constants/data';
import FastImage from 'react-native-fast-image';
import { colors } from '../constants/color';
import { useSharedValue } from 'react-native-reanimated';
import CustomText from './CustomText';
import CustomButton from './CustomButton';

const { width } = Dimensions.get('screen');

const ITEM_WIDTH = width * 0.9;
const ITEM_SPACING = 10;

const CustomCarousel = React.memo(({ autoPlay = true, type }) => {
    const isRtl = I18nManager.isRTL;
    const scrollOffsetValue = useSharedValue(isRtl ? -0 : 0);

    const [currentIndex, setCurrentIndex] = useState(0);

    const renderItem = useCallback(({ item }) => {
        return (
            <View style={styles.slideContainer}>
                <FastImage
                    style={styles.image}
                    source={{ uri: item?.image }}
                    resizeMode={FastImage.resizeMode.cover}
                />

                <View style={{ position: "absolute", paddingHorizontal: 15, paddingVertical: 20, gap: 15 }}>
                    <CustomText bold xl style={{ color: colors.white }}>Summer Sale 50% off</CustomText>
                    <CustomText light l style={{ color: colors.white, width: "80%" }}>Shop the latest electronics and gadgets</CustomText>

                    <CustomButton
                        title={'Shop Now'}
                        style={{ width: "45%", backgroundColor: colors.white, height: 35 }}
                        textStyle={{ color: colors.black, fontWeight: "100", fontSize: 16 }}
                    />

                </View>
            </View>
        );
    }, []);

    return (
        <View style={styles.carouselContainer}>
            <Carousel
                width={ITEM_WIDTH}
                height={170}
                data={carouselData}
                loop
                snapEnabled
                pagingEnabled
                autoPlay={autoPlay}
                autoPlayInterval={2000}
                style={{ width }}
                defaultScrollOffsetValue={scrollOffsetValue}
                containerStyle={{
                    // marginBottom: 10,
                }}
                mode="parallax"
                modeConfig={{
                    parallaxScrollingScale: 0.95,
                    parallaxScrollingOffset: ITEM_SPACING,
                }}
                renderItem={renderItem}
                onSnapToItem={setCurrentIndex}
            />


            <View style={styles.dotsBox}>
                {carouselData.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            currentIndex === index &&
                            {
                                backgroundColor: colors.white,
                                width: 15
                            },
                        ]}
                    />
                ))}
            </View>
        </View>
    );
});

export default CustomCarousel;

const styles = StyleSheet.create({
    carouselContainer: {
        marginHorizontal: -20,
        marginLeft: -10
    },
    slideContainer: {
        width: ITEM_WIDTH,
        paddingRight: ITEM_SPACING, // 👈 creates spacing feel between cards
    },
    image: {
        width: ITEM_WIDTH,
        height: 170,
        borderRadius: 12,
    },

    dotsBox: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 6,
        top: -25
    },

    dot: {
        width: 8,
        height: 8,
        borderRadius: 10,
        backgroundColor: '#ddd',
    },
});