import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomText from './CustomText'
import CartData from './CartData'
import LabelValue from './LabelValue'
import BorderLine from './BorderLine'
import { dollarSum, subTotalCalculation } from '../constants/helper'
import { colors } from '../constants/color'
import { fonts } from '../constants/fonts'

const OrderDetail = ({data}) => {
    return (
        <View style={{marginTop:20}}>
            <View style={{ alignItems: "flex-end", marginBottom: 10 }}>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                    <CustomText semiBold >Order</CustomText>
                    <CustomText semiBold >#123456</CustomText>
                </View>
                <CustomText xxs semiBold style={{ color: colors.black1 }}>January 10, 2026</CustomText>
            </View>

            <CartData
                data={data}
                removeCounter={false}
            />


            <LabelValue
                label={'subTotal'}
                value={subTotalCalculation(data)}
            />
            <LabelValue
                label={'shipping'}
                value={'Free'}
                percentage
            />

            <BorderLine centerLine style={styles.borderLine} />

            <LabelValue
                label={'total'}
                value={subTotalCalculation(data)}
                black
                style={styles.totalText}
                usdPrice={dollarSum(data)}
                usdRight
            />
        </View>
    )
}

export default OrderDetail

const styles = StyleSheet.create({
    totalText: {
        fontFamily: fonts.semiBold,
    },
    borderLine: {
        marginBottom: 10,
    },
})