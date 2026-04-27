import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ShadowWrapper from '../components/ShadowWrapper'
import CustomText from '../components/CustomText'
import PriceWithUsdValue from '../components/PriceWithUsdValue'
import { useSelector } from 'react-redux'
import { colors } from '../constants/color'
import { dollarSum, subTotalCalculation } from '../constants/helper'

const TotalAmountWithDelivery = ({ themeColor }) => {
    const cartData = useSelector((state) => state.cart.cart)
    return (

        <ShadowWrapper style={styles.summaryCard}>
            <View style={styles.row}>
                <CustomText bold xl>totalAmount</CustomText>
                <PriceWithUsdValue
                    price={subTotalCalculation(cartData)}
                    usdPrice={dollarSum(cartData)}
                />
            </View>

            <View style={styles.divider} />

            <View style={styles.row}>
                <CustomText semiBold gray>orderValue</CustomText>
                <PriceWithUsdValue
                    price={subTotalCalculation(cartData)}
                    priceStyle={[{ fontSize: 14 }, themeColor]}
                    themeColor={themeColor}
                />

            </View>

            <View style={[styles.row, { marginTop: 15 }]}>
                <CustomText semiBold gray>delFee</CustomText>
                <PriceWithUsdValue
                    price={'free'}
                    priceStyle={[{ fontSize: 14, },]}
                    themeColor={themeColor}
                />
            </View>
        </ShadowWrapper>
    )
}

export default TotalAmountWithDelivery

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    summaryCard: {
        backgroundColor: colors.white,
        padding: 20,
        borderRadius: 16,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    divider: {
        height: 1,
        backgroundColor: colors.gray13,
        marginVertical: 20,
    },
    cardSelector: {
        backgroundColor: colors.white,
        padding: 16,
        borderRadius: 16,
        marginBottom: 20,
    },
    cardInputDisplay: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.gray14,
        borderWidth: 1,
        borderColor: colors.purple3,
        borderRadius: 12,
        padding: 15,
    },
    editBtn: {
        marginTop: 10,
        alignSelf: 'flex-start',
    },
    orDivider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 15,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: colors.gray13,
    },
    addCardBtn: {
        backgroundColor: colors.gray23,
        height: 50,
    },
    securityBox: {
        flexDirection: 'row',
        backgroundColor: colors.secondary3,
        borderWidth: 1,
        borderColor: colors.secondary,
        borderRadius: 10,
        padding: 12,
        alignItems: 'center',
        marginBottom: 20,
    },
    securityText: {
        marginLeft: 10,
        color: colors.gray23,
        flex: 1,
    },
    payNowBtn: {
        backgroundColor: colors.purple,
        marginBottom: 12,
    },
    backBtn: {
        marginBottom: 30,
        borderColor: colors.purple3,
    },
    footer: {
        alignItems: 'center',
        marginTop: 10,
    },
    cardLogos: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20
    },
    logoPlaceholder: {
        padding: 5,
        opacity: 0.8
    }
});