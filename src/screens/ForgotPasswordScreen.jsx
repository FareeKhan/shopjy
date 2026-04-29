import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import CustomScreenView from '../components/CustomScreenView'
import HeaderBox from '../components/HeaderBox'
import ShadowWrapper from '../components/ShadowWrapper'
import { colors } from '../constants/color'
import Ionicons from 'react-native-vector-icons/Ionicons'
import CustomText from '../components/CustomText'
import CustomInput from '../components/CustomInput'
import CustomButton from '../components/CustomButton'
import { height } from '../constants/data'

const ForgotPasswordScreen = ({navigation}) => {
    return (
        <CustomScreenView>
            <HeaderBox
                title={'forgotPass'}
            />

            <ShadowWrapper>
                <View style={{ alignItems: "center", gap: 10 }}>
                    <View style={{ width: 100, height: 100, backgroundColor: colors.black, borderRadius: 50, alignItems: "center", justifyContent: "center" }}>
                        <Ionicons name={'key-outline'} size={50} color={colors.secondary} />
                    </View>
                    <CustomText style={{ fontSize: 18 }} bold>forgotPassword</CustomText>
                    <CustomText style={{}} xs light>resetPassword</CustomText>
                </View>


                <CustomInput
                    label={'emailAddress'}
                    placeholder={'email@gmail.com'}
                    borderInput
                    mail
                    style={{ marginVertical: 20 }}

                />

                <CustomButton
                    title={'sendResetLink'}
                    style={{ height: 50 }}
                    textStyle={{ fontSize: 16 }}
                    onPress={()=>navigation.navigate('OTPScreen')}
                />
            </ShadowWrapper>

            {/* <TouchableOpacity style={{marginTop:15,alignItems:"center"}}>
                <CustomText medium style={{color:colors.secondary}}>backtoLogin</CustomText>
            </TouchableOpacity> */}
        </CustomScreenView>
    )
}

export default ForgotPasswordScreen

const styles = StyleSheet.create({})