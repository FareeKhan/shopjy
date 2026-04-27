import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import CustomScreenView from '../components/CustomScreenView'
import HeaderBox from '../components/HeaderBox'
import CustomText from '../components/CustomText'
import ShadowWrapper from '../components/ShadowWrapper'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { colors } from '../constants/color'
import { addressData, height, paymentMethods, width } from '../constants/data'
import CustomButton from '../components/CustomButton'
import BorderLine from '../components/BorderLine'
import RemoteImage from '../components/RemoteImage'

const PaymentAddress = ({ navigation }) => {

    const [expandTab, setExpandTab] = useState('')

    const renderItem = ({ item, index }) => {
        return (
            <View>
                <CustomText semiBold xl >{item?.type}</CustomText>
                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginVertical: 20 }}>
                    <View>
                        <CustomText medium s style={{ color: colors.black3 }}>{item?.street}</CustomText>
                        <CustomText medium s style={{ color: colors.black3 }}>{item?.landmark}</CustomText>
                        <CustomText medium s style={{ color: colors.black3 }}>{item?.cityCountry}</CustomText>
                    </View>

                    <View style={{ width: 45, height: 45, borderWidth: 1, borderRadius: 50, borderColor: colors.gray, alignItems: "center", justifyContent: "center" }}>
                        <Ionicons name={'location-outline'} size={22} color={colors.black} />
                    </View>
                </View>


                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                    <CustomButton
                        title={'edit'}
                        style={{ width: "48%", height: 32, backgroundColor: colors.secondary, borderRadius: 5 }}
                        textStyle={{ color: colors.black }}
                        onPress={() => navigation.navigate('AddNewAddressScreen')}

                    />
                    <CustomButton
                        title={'delete'}
                        style={{ width: "48%", height: 32, backgroundColor: colors.red2, borderRadius: 5 }}
                        onPress={() => console.log('ssss')}
                        textStyle={{ color: colors.red }}
                    />
                </View>

                {
                    addressData?.length - 1 == index &&
                    <CustomButton
                        title={'addAddress'}
                        style={{ marginTop: 30 }}
                        onPress={() => navigation.navigate('AddNewAddressScreen')}
                    />
                }

            </View>
        )
    }


    const renderPaymentItem = ({ item, index }) => {
        return (
            <View>
                <View>
                    <CustomText semiBold xl >{item?.cardHolder}</CustomText>
                    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginVertical: 20 }}>
                        <View>
                            <CustomText medium l style={{ color: colors.gray2 }}>{item?.cardNumber}</CustomText>
                            <CustomText medium l style={{ color: colors.gray2 }}>{item?.expiryDate}</CustomText>
                        </View>

                        <RemoteImage
                            uri={item?.brand}
                            style={{ width: 80, height: 40, }}
                            resizeMode='contain'
                        />
                    </View>


                    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                        <CustomButton
                            title={'edit'}
                            style={{ width: "48%", height: 32, backgroundColor: colors.secondary, borderRadius: 5 }}
                            textStyle={{ color: colors.black }}
                            onPress={() => navigation.navigate('AddNewCardScreen')}
                        />
                        <CustomButton
                            title={'delete'}
                            style={{ width: "48%", height: 32, backgroundColor: colors.red2, borderRadius: 5 }}
                            onPress={() => console.log('ssss')}
                            textStyle={{ color: colors.red }}
                        />
                    </View>

                    {
                        paymentMethods?.length - 1 == index &&
                        <CustomButton
                            title={'addNewCard'}
                            style={{ marginTop: 30 }}
                            onPress={() => navigation.navigate('AddNewCardScreen')}
                        />
                    }

                </View>
            </View>
        )
    }

    const handleExpandTab = (text) => {
        if (expandTab == 'address' || expandTab == 'payment') {
            setExpandTab('')
            return
        }
        setExpandTab(text)
    }

    return (
        <CustomScreenView>
            <HeaderBox
                title={'paymentAddress'}
            />

            <ShadowWrapper style={[{ padding: 0, paddingHorizontal: 15 }, expandTab == 'address' && { paddingBottom: 12 }]} >
                <TouchableOpacity onPress={() => handleExpandTab('address')} style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 12 }}>
                    <CustomText medium>address</CustomText>
                    <Ionicons name={expandTab == 'address' ? 'arrow-up-outline' : 'arrow-down-outline'} size={15} color={colors.gray1} />
                </TouchableOpacity>
                {
                    expandTab == 'address' &&
                    <FlatList
                        data={addressData}
                        keyExtractor={(item, index) => index?.toString()}
                        renderItem={renderItem}
                        ItemSeparatorComponent={<BorderLine mv style={{ marginVertical: 30 }} />}
                        contentContainerStyle={{ marginTop: 10 }}
                        scrollEnabled={false}
                    />
                }
            </ShadowWrapper>

            <ShadowWrapper style={[{ padding: 0, paddingHorizontal: 15 }, expandTab == 'payment' && { paddingBottom: 12 }]} >
                <TouchableOpacity onPress={() => handleExpandTab('payment')} style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 12 }}>

                    <CustomText medium>paymentMethod</CustomText>
                    <Ionicons name={expandTab == 'payment' ? 'arrow-up-outline' : 'arrow-down-outline'} size={15} color={colors.gray1} />
                </TouchableOpacity>


                {
                    expandTab == 'payment' &&
                    <FlatList
                        data={paymentMethods}
                        keyExtractor={(item, index) => index?.toString()}
                        renderItem={renderPaymentItem}
                        ItemSeparatorComponent={<BorderLine mv style={{ marginVertical: 30 }} />}
                        contentContainerStyle={{ marginTop: 10 }}
                        scrollEnabled={false}
                    />
                }

            </ShadowWrapper>
        </CustomScreenView>
    )
}

export default PaymentAddress

const styles = StyleSheet.create({})