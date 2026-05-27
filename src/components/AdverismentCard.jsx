import { I18nManager, StyleSheet,  TouchableOpacity, View } from 'react-native'
import React from 'react'
import CustomText from './CustomText'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { colors } from '../constants/color'

const AdverismentCard = ({ headTitle, discount, subTitle }) => {
    return (
        <View style={{ flexDirection: "row", marginTop: 15, marginBottom: 25, alignItems: "center", justifyContent: "space-between", paddingHorizontal: 13, overflow: "hidden", paddingVertical: 16, borderRadius: 32, backgroundColor: colors.secondary }}>
            <View style={{ gap: 12 }}>
                <View style={{ backgroundColor: colors.secondary1, zIndex: 999, alignItems: "center", paddingVertical: 7, borderRadius: 50 }}>
                    <CustomText>{headTitle}</CustomText>
                </View>
                <CustomText bold l>{discount}</CustomText>
                <CustomText>{subTitle}</CustomText>
            </View>


            <TouchableOpacity style={{ width: 46, height: 46, backgroundColor: colors.black, zIndex: 999, borderRadius: 50, alignItems: "center", justifyContent: "center" }}>
                <Ionicons name={I18nManager.isRTL ? 'arrow-back' : 'arrow-forward'} size={25} color={colors.white} />
            </TouchableOpacity>




            <View style={{ width: 110, height: 110, backgroundColor: colors.black4, position: "absolute", borderRadius: 100, right: -24, top: 45 }} />
            <View style={{ width: 110, height: 110, borderWidth: 8, borderColor: colors.black4, position: "absolute", borderRadius: 100, top: -65, left: 60 }} />
        </View>
    )
}

export default AdverismentCard

const styles = StyleSheet.create({})