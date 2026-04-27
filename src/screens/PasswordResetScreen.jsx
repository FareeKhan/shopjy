import { I18nManager, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import CustomScreenView from '../components/CustomScreenView'
import HeaderBox from '../components/HeaderBox'
import ShadowWrapper from '../components/ShadowWrapper'
import Feather from 'react-native-vector-icons/Feather'
import CustomText from '../components/CustomText'
import CustomButton from '../components/CustomButton'
import { colors } from '../constants/color'
import CustomInput from '../components/CustomInput'


//   "newPassword":"New Password",
//   "strongPassword":"Choose a strong password to protect your account",
//   "enterNewPassword":"Enter new password",
//   "enterConfirmPassword":"Enter confirm password",
//   "passwordRequirment":"Password Requirements:",
//   "leastCharacter":"At least 8 characters",
//   "upperCase":"At least one uppercase letter",
//   "oneNumber":"At least one number",



const PasswordResetScreen = () => {
    return (
        <CustomScreenView>
            <HeaderBox
                title={'newPassword'}
            />
            <ShadowWrapper>
                <View style={styles.centerBox}>
                    <View style={styles.iconCircle}>
                        <Feather name={'lock'} size={55} color={colors.purple} />
                    </View>
                    <CustomText style={styles.title} bold>newPassword</CustomText>
                    <CustomText style={styles.subtitle} xs light>Choose a strong password to protect your account</CustomText>
                </View>



                <CustomInput
                    label={'newPassword'}
                    placeholder={'enterNewPassword'}
                    eye
                    borderInput
                />


                <CustomInput
                    label={'confirmPassword'}
                    placeholder={'enterConfirmPassword'}
                    eye
                    borderInput
                    security
                />



                <View style={{ borderWidth: 1, borderColor: colors.purple3,borderRadius:20,padding:15,backgroundColor:colors.purple4,marginTop:15,marginBottom:30 }}>
                    <CustomText style={{marginBottom:15}}>passwordRequirment</CustomText>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                        <Feather name={'check-circle'} size={18} color={colors.green} />
                        <CustomText medium s style={{color:colors.gray27}}>leastCharacter</CustomText>
                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 8,marginVertical:9 }}>
                        <Feather name={'check-circle'} size={18} color={colors.green} />
                        <CustomText medium s style={{color:colors.gray27}}>upperCase</CustomText>
                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                        <Feather name={'check-circle'} size={18} color={colors.green} />
                        <CustomText medium s style={{color:colors.gray27}}>oneNumber</CustomText>
                    </View>
                </View>


                <CustomButton
                    title={'resetPasword'}
                    style={styles.button}
                    textStyle={styles.buttonText}
                />
            </ShadowWrapper>
        </CustomScreenView>
    )
}

export default PasswordResetScreen

const styles = StyleSheet.create({
    centerBox: {
        alignItems: "center",
        gap: 10,
    },
    iconCircle: {
        width: 100,
        height: 100,
        backgroundColor: colors.purple2,
        borderRadius: 50,
        alignItems: "center",
        justifyContent: "center",
    },
    title: {
        fontSize: 18,
    },
    resendContainer: {
        alignItems: "center",
        marginTop: 10,
    },
    resendBtn: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        marginTop: 7,
        marginBottom: 25,
    },
    resendTextColor: {
        color: colors.secondary,
    },

    button: {
        height: 50,
    },
    buttonText: {
        fontSize: 16,
    },

    backBtn: {
        marginTop: 15,
        alignItems: "center",
    },
    backText: {
        color: colors.secondary,
    },
})