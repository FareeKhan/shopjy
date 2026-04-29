import { I18nManager, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import CustomScreenView from '../components/CustomScreenView'
import HeaderBox from '../components/HeaderBox'
import ShadowWrapper from '../components/ShadowWrapper'
import { colors } from '../constants/color'
import CustomText from '../components/CustomText'
import CustomButton from '../components/CustomButton'
import {
    CodeField,
    Cursor,
    useBlurOnFulfill,
    useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import { fonts } from '../constants/fonts'
import Feather from 'react-native-vector-icons/Feather'

const CELL_COUNT = 6;

const OTPScreen = ({ navigation }) => {
    const [value, setValue] = useState('');
    const [timer, setTimer] = useState('45');
    const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
    const [props, getCellOnLayoutHandler] = useClearByFocusCell({
        value,
        setValue,
    });

    useEffect(() => {
        if (timer <= 0) return;

        const interval = setInterval(() => {
            setTimer(prev => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [timer]);



    return (
        <CustomScreenView>
            <HeaderBox title={'verifyCode'} />

            <ShadowWrapper>
                <View style={styles.centerBox}>
                    <View style={styles.iconCircle}>
                        <Feather name={'shield'} size={55} color={colors.secondary} />
                    </View>
                    <CustomText style={styles.title} bold>enterCode</CustomText>
                    <CustomText style={styles.subtitle} xs light>verificationCode</CustomText>
                    <CustomText style={styles.email} xs medium>email@gmail.com</CustomText>
                </View>

                <CodeField
                    ref={ref}
                    {...props}
                    value={value}
                    onChangeText={setValue}
                    cellCount={CELL_COUNT}
                    rootStyle={styles.codeFieldRoot}
                    keyboardType="number-pad"
                    textContentType="oneTimeCode"
                    renderCell={({ index, symbol, isFocused }) => (
                        <View
                            key={index}
                            style={[styles.cell, isFocused && styles.focusCell]}
                        >
                            <Text
                                style={styles.cellTxt}
                                onLayout={getCellOnLayoutHandler(index)}
                            >
                                {symbol || (isFocused ? <Cursor /> : null)}
                            </Text>
                        </View>
                    )}
                />

                <View style={styles.resendContainer}>
                    <CustomText s>didntRcvCode</CustomText>
                    <TouchableOpacity style={styles.resendBtn}>
                        <CustomText medium s style={styles.resendTextColor}>resend</CustomText>
                        <CustomText translate={false} s medium style={styles.resendTextColor}>({timer})</CustomText>
                        <Feather name={'refresh-ccw'} color={colors.secondary} size={17} />
                    </TouchableOpacity>
                </View>

                <CustomButton
                    title={'verifyCode'}
                    style={styles.button}
                    textStyle={styles.buttonText}
                    onPress={()=>navigation.navigate('PasswordResetScreen')}
                />
            </ShadowWrapper>

            <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                <CustomText medium style={styles.backText}>backtoLogin</CustomText>
            </TouchableOpacity>
        </CustomScreenView>
    )
}

export default OTPScreen

const styles = StyleSheet.create({
    centerBox: {
        alignItems: "center",
        gap: 10,
    },
    iconCircle: {
        width: 100,
        height: 100,
        backgroundColor: colors.secondary2,
        borderRadius: 50,
        alignItems: "center",
        justifyContent: "center",
    },
    title: {
        fontSize: 18,
    },
    subtitle: {},
    email: {},

    codeFieldRoot: {
        marginBottom: 16,
        flexDirection: I18nManager.isRTL ? 'row-reverse' : 'row',
        justifyContent: "center",
        gap: 15,
        marginVertical: 35
    },
    cell: {
        width: 45,
        height: 45,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.gray4,
        paddingBottom: 5,
        borderRadius: 10,
        paddingTop: 5
    },
    cellTxt: {
        fontSize: 25,
        color: colors.black,
        fontFamily: fonts.regular,
    },
    focusCell: {
        borderWidth: 1,
        borderColor: colors.secondary,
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