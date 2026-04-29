import React, { useRef, useState, useCallback } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    Dimensions,
    Image
} from 'react-native';

import RemoteImage from '../components/RemoteImage'
import CustomText from '../components/CustomText'
import CustomButton from '../components/CustomButton'
import { colors } from '../constants/color';
import { height } from '../constants/data';
const { width } = Dimensions.get('window');

const ONBOARDING_DATA = [
    { id: '1', title: 'Welcome', description: 'Discover amazing features of our app' },
    { id: '2', title: 'Track', description: 'Track everything in real time easily' },
    { id: '3', title: 'Get Started', description: 'Let’s get you started quickly' },
];

export default function OnBoardingScreen({ navigation }) {
    const [activeIndex, setActiveIndex] = useState(0);

    const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
        if (viewableItems.length > 0) {
            const index = viewableItems[0].index;
            if (index !== null && index !== undefined) {
                setActiveIndex(index);
            }
        }
    }).current;

    const viewabilityConfig = useRef({
        itemVisiblePercentThreshold: 80,
    }).current;

    return (
        <View style={styles.container}>
            <FlatList
                data={ONBOARDING_DATA}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                renderItem={({ item, index }) => (
                    <View style={styles.itemContainer}>
                        {
                            index == 0 ?

                                <View style={{ gap: 10 }}>
                                    <Image source={require('../assets/images/Logo.png')} />
                                    <CustomText>premiumShopping</CustomText>
                                </View>
                                :
                                index == 1 ?
                                    <View style={{ gap: 13, alignItems: "center", width: "90%", top: -50 }}>
                                        <Image source={require('../assets/images/firstBoard.png')} style={{ marginBottom: 18 }} />
                                        <CustomText semiBold>highQuality</CustomText>
                                        <CustomText style={{ textAlign: "center" }}>discoverUniqueProducts</CustomText>
                                    </View>
                                    :

                                    <View style={{ gap: 50, alignItems: "center", width: "90%" }}>
                                        <Image source={require('../assets/images/secondBoard.png')} />
                                        <View style={{ alignItems: "center", gap: 10 }}>
                                            <CustomText semiBold xl>areYouReady</CustomText>
                                            <CustomText style={{ textAlign: "center" }}>joinHappyCustomer</CustomText>
                                        </View>

                                        <CustomButton
                                            title={'startNow'}
                                            style={{ width: "70%", height: 50, borderRadius: 50 }}
                                            arrow
                                            onPress={() => navigation.navigate('LoginScreen')}

                                        />
                                    </View>
                        }


                    </View>
                )}
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={viewabilityConfig}
            />
            {
                activeIndex != ONBOARDING_DATA.length - 1 &&
                <View style={styles.dotsContainer}>
                    {ONBOARDING_DATA.map((_, index) => (
                        <View
                            key={index}
                            style={[
                                styles.dot,
                                activeIndex === index && styles.activeDot, activeIndex === index && activeIndex == 1 && { backgroundColor: colors.secondary }
                            ]}
                        />
                    ))}
                </View>

            }

        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },

    itemContainer: {
        width,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 10,
        textAlign: 'center',
    },

    desc: {
        fontSize: 16,
        textAlign: 'center',
        color: '#666',
        paddingHorizontal: 20,
    },

    dotsContainer: {
        position: 'absolute',
        bottom: 180,
        flexDirection: 'row',
        alignSelf: 'center',
    },

    dot: {
        width: 7,
        height: 7,
        borderRadius: 50,
        backgroundColor: colors.gray,
        marginHorizontal: 3,
    },

    activeDot: {
        backgroundColor: '#000',
        width: 25,
    },
});