import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import CustomScreenView from '../components/CustomScreenView'
import HorizontalTabs from '../components/HorizontalTabs'
import HeaderBox from '../components/HeaderBox'
import { orderData, orderFilters } from '../constants/data'
import ShadowWrapper from '../components/ShadowWrapper'
import CustomText from '../components/CustomText'
import { colors } from '../constants/color'
import BorderLine from '../components/BorderLine'
import PriceSymbol from '../components/PriceSymbol'
import { fonts } from '../constants/fonts'
import DollarText from '../components/DollarText'
import CustomButton from '../components/CustomButton'
import Feather from 'react-native-vector-icons/Feather'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'

const MyOrdersScreen = ({ navigation }) => {
    const [data, setData] = useState(orderData)

    const handlePress = (item) => {
        if (item == 'all') {
            setData(orderData)
            return
        }
        const filterOrder = orderData?.filter((i) => i?.status == item)
        setData(filterOrder)
    }

    const renderItem = ({ item, index }) => {
        const statusColor = item?.status == 'delivered' ? colors.deliver : item?.status == 'accepted' ? colors.accpted : item?.status == 'out_for_delivery' ? colors.outForDeliver : item?.status == 'pending' ? colors.pending : colors.rejected
        return (
            <TouchableOpacity activeOpacity={0.6} onPress={() => navigation.navigate('OrderDetailScreen', {
                screen: "OrderDetail"
            })}>
                <ShadowWrapper>

                    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                        <View style={{ backgroundColor: statusColor, paddingHorizontal: 15, paddingVertical: 7, borderRadius: 50 }}>
                            <CustomText s semiBold style={{ color: colors.white, textTransform: "capitalize" }}>{item?.status}</CustomText>
                        </View>
                        <View style={{ gap: 5 }}>
                            <CustomText translate={false} semiBold style={{ marginLeft: "auto" }}>#{item?.id}</CustomText>
                            <CustomText light xs style={{ color: colors.gray3 }}>{item?.date}</CustomText>
                        </View>
                    </View>

                    <CustomText translate={false} medium xs style={{ marginVertical: 20 }} >{item?.itemsSummary}</CustomText>
                    <BorderLine centerLine />


                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                        <View style={{ gap: 5, marginTop: 10 }}>
                            <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                                <CustomText translate={false} l semiBold>{item?.totalPrice} <PriceSymbol style={{ fontFamily: fonts.semiBold }} /></CustomText>
                                <CustomText style={{ textDecorationLine: 'line-through', color: colors.gray2 }} s >{item?.originalPrice}</CustomText>
                            </View>
                            <DollarText usdPrice={item?.usdEquivalent} />
                        </View>

                        <CustomText semiBold style={{ color: colors.gray3 }} xs>3 Products</CustomText>
                    </View>

                    <View style={{ marginTop: 20 }}>
                        {
                            item?.status == 'accepted' ?
                                <CustomButton
                                    title={'deliveredSoon'}
                                    disabled
                                />
                                :
                                item?.status == 'out_for_delivery' ?
                                    <CustomButton
                                        leftIcon={<MaterialIcons name={'local-shipping'} color={colors.black} size={20} />}
                                        title={'trackOrder'}
                                        style={{ backgroundColor: colors.secondary }}
                                        textStyle={{ color: colors.black }}
                                        onPress={() => navigation.navigate('OrderDetailScreen')}
                                    />

                                    :
                                    item?.status == 'rejected' ?
                                        <CustomButton
                                            title={'reOrder'}
                                        />

                                        :
                                        item?.status == 'pending' ?
                                            <CustomButton
                                                title={'awaitingConfirmation'}
                                                disabled
                                            />

                                            :

                                            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                                                <CustomButton
                                                    title={'reOrder'}
                                                    style={{ width: "48%", height: 32, backgroundColor: colors.secondary }}
                                                />

                                                <CustomButton
                                                    title={'review'}
                                                    style={{ width: "48%", height: 32 }}
                                                    leftIcon={<Feather name={"star"} color={colors.white} size={15} />}

                                                />
                                            </View>
                        }
                    </View>


                </ShadowWrapper>
            </TouchableOpacity>
        )
    }

    return (
        <CustomScreenView>
            <HeaderBox
                title={'myOrders'}
            />

            {/* <EmptyData
                imagePath={require('../assets/images/emptyOrder.png')}
                title={'choiceStart'}
                colorText={'here'}
                subTitle={'proceedEasily'}
                button={true}
                style={{ width: "80%",marginTop: 50  }}
                bold
                containerStyle={{marginTop: 50}}
            /> */}


            <HorizontalTabs
                data={orderFilters}
                handlePress={handlePress}

            />


            <FlatList
                data={data}
                keyExtractor={(item, index) => index?.toString()}
                renderItem={renderItem}
                contentContainerStyle={{ marginHorizontal: 5, marginBottom: 10 }}
            />





        </CustomScreenView>
    )
}

export default MyOrdersScreen

const styles = StyleSheet.create({})