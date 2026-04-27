import { Image, StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import CustomScreenView from '../components/CustomScreenView'
import HeaderBox from '../components/HeaderBox'
import ShadowWrapper from '../components/ShadowWrapper'
import CustomText from '../components/CustomText'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'
import { colors } from '../constants/color'
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { socialIcons } from '../constants/data'
import Clipboard from '@react-native-clipboard/clipboard'
import { showMessage } from 'react-native-flash-message'
import { useTranslation } from 'react-i18next'

const ReferalLinkScreen = () => {
    const { t } = useTranslation()

    const handleClipboard = () => {
        Clipboard.setString('SARAH024');
        showMessage({
            type: "success",
            message: t('yourCodeisCopied'),
        })
    }

    const handleLinkToClipboard = () => {
        Clipboard.setString('https://shopajy.com/ref/SARAH2024');
        showMessage({
            type: "success",
            message: t('linkCopied'),
        })
    }




    return (
        <CustomScreenView>
            <HeaderBox title={'referalLinks'} />

            <LinearGradient
                colors={['#AD46FF', '#AD46FF', '#8200DB']}
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0 }}
                style={styles.linearGradient}
            >
                <View style={styles.containerPadding}>
                    <View style={styles.rowBetween}>
                        <CustomText style={styles.whiteText} xl medium>
                            yourReferalCode
                        </CustomText>
                        <FontAwesome5 name={'chess-queen'} color={colors.white} size={20} />
                    </View>

                    <View style={styles.whiteBox}>
                        <View style={styles.blackBox}>
                            <Image
                                source={require('../assets/images/whiteDots.png')}
                                style={styles.image}
                            />
                        </View>
                    </View>

                    <View style={styles.purpleCard}>
                        <CustomText style={styles.lightPurpleText} xxl semiBold>
                            referalCode
                        </CustomText>
                        <CustomText xxxl semiBold style={styles.whiteText}>
                            SARAH024
                        </CustomText>
                    </View>
                </View>
            </LinearGradient>

            <ShadowWrapper>
                <View style={styles.rowBetween}>
                    <CustomText medium>referalCode</CustomText>
                    <Feather name={'link'} size={15} color={colors.purple} />
                </View>

                <View style={styles.referralInner}>
                    <View style={styles.codeBox}>
                        <CustomText style={styles.purpleText} medium>
                            SARAH2024
                        </CustomText>
                    </View>
                    <TouchableOpacity onPress={handleClipboard} style={styles.copyBtn}>
                        <Feather name={'copy'} size={20} color={colors.white} />
                    </TouchableOpacity>
                </View>

                <CustomText style={styles.centerText} xs>
                    customerCheckout
                </CustomText>
            </ShadowWrapper>

            <ShadowWrapper>
                <View style={styles.rowBetween}>
                    <CustomText medium>referalLinks</CustomText>
                    <Ionicons name={'share-social-outline'} size={20} color={colors.blue} />
                </View>

                <View style={styles.referralInner}>
                    <View style={styles.codeBox}>
                        <CustomText style={styles.grayText} translate={false}>
                            https://shopajy.com/ref/SARAH2024
                        </CustomText>
                    </View>
                    <TouchableOpacity onPress={handleLinkToClipboard} style={styles.copyBtnBlue}>
                        <Feather name={'copy'} size={20} color={colors.white} />
                    </TouchableOpacity>
                </View>

                <CustomText style={styles.centerText} xs>
                    shareThisLink
                </CustomText>
            </ShadowWrapper>

            <ShadowWrapper>
                <View style={styles.rowBetween}>
                    <CustomText medium>shareVia</CustomText>
                    <Ionicons name={'share-social-outline'} size={20} color={colors.blue} />
                </View>

                <View style={styles.socialRow}>
                    {socialIcons?.map((item, index) => {
                        return (
                            <TouchableOpacity key={index} style={[styles.socialBtn, { backgroundColor: item?.color }]}>
                                {item?.icon}
                            </TouchableOpacity>
                        )
                    })}
                </View>
            </ShadowWrapper>

            <View style={styles.analyticsBox}>
                <View style={[styles.rowBetween, styles.marginBottom10]}>
                    <CustomText medium>linkAnalytics</CustomText>
                    <Ionicons name={'share-social-outline'} size={20} color={colors.blue} />
                </View>

                <View style={styles.analyticsRow}>
                    <View>
                        <CustomText style={styles.analyticsNumber} semiBold xxxl>
                            89
                        </CustomText>
                        <CustomText xxs>clicks</CustomText>
                    </View>

                    <View>
                        <CustomText style={styles.analyticsNumber} semiBold xxxl>
                            34
                        </CustomText>
                        <CustomText xxs>conversion</CustomText>
                    </View>

                    <View>
                        <CustomText style={styles.analyticsNumber} semiBold xxxl>
                            38%
                        </CustomText>
                        <CustomText xxs>rate</CustomText>
                    </View>
                </View>
            </View>
        </CustomScreenView>
    )
}

export default ReferalLinkScreen

const styles = StyleSheet.create({
    linearGradient: {
        flex: 1,
        borderRadius: 15,
        marginTop: 20
    },

    containerPadding: {
        padding: 25
    },

    rowBetween: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 16
    },

    whiteText: {
        color: colors.white
    },

    whiteBox: {
        height: 190,
        width: "100%",
        backgroundColor: colors.white,
        alignSelf: "center",
        borderRadius: 10,
        justifyContent: "center"
    },

    blackBox: {
        height: 160,
        width: 160,
        backgroundColor: "black",
        alignSelf: "center",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },

    image: {
        width: 60,
        height: 60
    },

    purpleCard: {
        backgroundColor: colors.purple2,
        alignItems: "center",
        paddingVertical: 16,
        gap: 8,
        borderRadius: 16,
        marginTop: 16
    },

    lightPurpleText: {
        color: '#F3E8FF'
    },

    purpleText: {
        color: colors.purple
    },

    grayText: {
        color: colors.gray27
    },

    referralInner: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        marginBottom: 20
    },

    copyBtn: {
        width: 40,
        height: 40,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 12,
        backgroundColor: colors.purple
    },

    copyBtnBlue: {
        width: 40,
        height: 40,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 12,
        backgroundColor: colors.blue
    },

    codeBox: {
        backgroundColor: '#F9FAFB',
        height: 40,
        width: "85%",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },

    centerText: {
        textAlign: "center"
    },

    socialRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 10
    },

    socialBtn: {
        width: 50,
        height: 50,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },

    analyticsBox: {
        padding: 20,
        borderWidth: 1,
        borderRadius: 10,
        backgroundColor: colors.purple1,
        borderColor: colors.purple2,
        marginTop: 20
    },

    analyticsRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: 'space-around'
    },

    analyticsNumber: {
        textAlign: "center",
        color: colors.purple
    },

    marginBottom10: {
        marginBottom: 10
    }
})