import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import CustomText from '../components/CustomText'
import { colors } from '../constants/color'
import { fonts } from '../constants/fonts'

const TitleViewAll = ({ title, viewAll,xxxl,semiBold,mv =true ,style}) => {
    return (
        <View style={[{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" },style]}>
            <CustomText medium xxl style={[mv && { marginVertical: 10 }]} xxxl={xxxl} semiBold={semiBold}>{title}</CustomText>

            {
                viewAll &&
                <TouchableOpacity >
                    <CustomText light style={{ marginVertical: 10,color:colors.secondary ,fontSize:15,fontFamily:fonts.semiBold}}>showAll</CustomText>
                </TouchableOpacity>
            }
        </View>
    )
}

export default TitleViewAll

const styles = StyleSheet.create({})