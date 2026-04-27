import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import RemoteImage from './RemoteImage'
import CustomText from './CustomText'
import PriceSymbol from './PriceSymbol'
import { colors } from '../constants/color'
import CustomButton from './CustomButton'
import { height } from '../constants/data'

const RecentlyViewed = ({ data }) => {
    const renderItem = ({ item, index }) => {
        return (
            <TouchableOpacity style={{
                flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 8, paddingHorizontal: 14,
                borderRadius: 8,
                borderWidth:1,
                borderColor:colors.gray5,
                backgroundColor:colors.white

            }}>
                <RemoteImage
                    uri={item?.image}
                    style={styles.image}
                />

                <View style={{ gap: 3 }}>
                    <CustomText s>{item?.title}</CustomText>
                    <CustomText translate={false} style={{ color: colors.gray21 }}><PriceSymbol style={{ color: colors.gray21 }} /> {item?.oldPrice}<CustomText translate={false} gray xs> ≈ {item?.usdEquivalent} USD</CustomText></CustomText>
                </View>



                <TouchableOpacity style={{ marginLeft: "auto", width: 60, height: 30, borderRadius: 5, backgroundColor: colors.secondary, alignItems: "center", justifyContent: "center" }}>
                    <CustomText l medium>add</CustomText>
                </TouchableOpacity>
            </TouchableOpacity>
        )
    }
    return (
        <View>
            <FlatList
                data={data}
                keyExtractor={(item, index) => index?.toString()}
                renderItem={renderItem}
                contentContainerStyle={styles.listContainer}
            />
        </View>
    )
}

export default RecentlyViewed

const styles = StyleSheet.create({
    image: {
        width: 48,
        height: 48,
        borderRadius: 8
    },
    listContainer: {
        gap: 15,
    }
})