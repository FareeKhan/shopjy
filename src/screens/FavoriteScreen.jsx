import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomScreenView from '../components/CustomScreenView'
import CustomText from '../components/CustomText'
import HeaderBox from '../components/HeaderBox'
import EmptyData from '../components/EmptyData'
import { height, kitchenProducts, width } from '../constants/data'
import { colors } from '../constants/color'
import CartData from '../components/CartData'
import CustomButton from '../components/CustomButton'
import BorderLine from '../components/BorderLine'

const FavoriteScreen = () => {
    return (
        <View style={{ flex: 1 }}>
            <CustomScreenView>
                <HeaderBox
                    title={'favorite'}
                    share
                />

                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginVertical: 20 }}>
                    <CustomText xxl medium>ShoppingCart</CustomText>
                    <View style={{ paddingHorizontal: 12, paddingVertical: 2, backgroundColor: colors.secondary, borderRadius: 10 }}>
                        <CustomText s medium>3</CustomText>
                    </View>
                </View>


                <CartData
                    data={kitchenProducts?.slice(0, 3)}
                />


                <CustomButton
                    title={'addAll'}
                    arrow
                    style={{ width: "90%", borderRadius: 50, height: 50, alignSelf: "center" }}
                />

            </CustomScreenView>
            <BorderLine centerLine />

            <View style={{ height: 80, marginTop: 20 }}>

                <CustomButton
                    title={'addAll'}
                    arrow
                    style={{ width: "90%", borderRadius: 50, height: 50, alignSelf: "center" }}
                />
            </View>



            {/* <EmptyData
                imagePath={require('../assets/images/emptyHeart.png')}
                title={'foundSomthing'}
                colorText={'loveYet'}
                subTitle={'saveProduct'}
                style={{ width: "90%" }}
                button
                containerStyle={{ marginTop: height / 10 }}
            /> */}

        </View>
    )
}

export default FavoriteScreen

const styles = StyleSheet.create({})