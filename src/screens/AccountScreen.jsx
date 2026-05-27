import { Alert, FlatList, I18nManager, Share, StyleSheet, TouchableOpacity, View } from 'react-native'
import React from 'react'
import CustomScreenView from '../components/CustomScreenView'
import HeaderBox from '../components/HeaderBox'
import CustomText from '../components/CustomText'
import { colors } from '../constants/color'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import Feather from 'react-native-vector-icons/Feather'
import CustomButton from '../components/CustomButton'
import TitleViewAll from '../components/TitleViewAll'
import { dashboardData,  orderButton, referalData } from '../constants/data'
import BorderLine from '../components/BorderLine'
import Ionicons from 'react-native-vector-icons/Ionicons'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import Clipboard from '@react-native-clipboard/clipboard'
import { showMessage } from 'react-native-flash-message'
import i18next from 'i18next'

const AccountScreen = ({ navigation }) => {

    const handleReferalLinks = (name) => {
        if (name == 'referalLink') {
            navigation.navigate('ReferalLinkScreen')
        } else if (name == 'earningHistory') {
            navigation.navigate('EarningHistory')
        } else {
            navigation.navigate('')
        }
    }



    const renderItem = ({ item }) => {
        return (
            <View style={[styles.card, { backgroundColor: item?.themeColor, borderColor: item?.borderColor }]}>
                <View style={styles.row}>
                    <CustomText xl style={{ color: colors.gray3 }}>{item?.label}</CustomText>
                    {item?.icon}
                </View>
                <CustomText bold style={{ color: item.color, fontSize: 20 }}>{item?.value}</CustomText>
            </View>
        )
    }

    const renderReferalData = ({ item }) => {


        return (
            <TouchableOpacity onPress={() => handleReferalLinks(item?.name)} style={styles.referralRow}>
                <Ionicons name={'chevron-forward-outline'} size={17} color={colors.black} />
                <CustomText medium>{item?.name}</CustomText>

                <View style={styles.referralIcon}>
                    {item?.icon}
                </View>
            </TouchableOpacity>
        )
    }

    const handleMainNavigation = (name) => {
        if (name == 'myOrder') {
            navigation.navigate('MyOrdersScreen')
        } else if (name == 'paymentAddress') {
            navigation.navigate('PaymentAddress')
        } else if (name == 'setting') {
            navigation.navigate('SettingScreen')
        } else {
            navigation.navigate('FavoriteScreen')
        }
    }



    const handleClipboard = () => {
        Clipboard.setString('SARAH2024');
        showMessage({
            type: "success",
            message: i18next.t('yourCodeisCopied'),
        })
    }

    const handleShareLink = async () => {
        try {
            const result = await Share.share({
                message: 'Check out this awesome app! Use my referral code: SARAH2024',
                url: 'https://yourapp.com',
                title: 'Referral Link',
            });

            if (result.action === Share.sharedAction) {
                if (result.activityType) {

                } else {
                    // Shared
                    Alert.alert('Success', 'Link shared successfully!');
                }
            }
        } catch (error) {
            Alert.alert('Error', error.message);
        }
    }

    return (
        <CustomScreenView>
            <HeaderBox title={'profile'} />

            <View style={styles.profileBox}>
                <View style={styles.profileHeader}>
                    <View style={styles.profileText}>
                        <CustomText medium>Peter Developer</CustomText>
                        <CustomText light>+963 999 123 456</CustomText>
                    </View>
                    <View style={styles.avatar}>
                        <FontAwesome name={'user-circle'} size={40} color={colors.white} />
                    </View>
                </View>

                <CustomButton
                    title={'editProfile'}
                    style={{ backgroundColor: colors.purple2 }}
                    textStyle={{ color: colors.purple }}
                    onPress={() => navigation.navigate('EditProfileScreen')}
                />
            </View>

            <View style={styles.referralBox}>
                <CustomText style={{ color: colors.gray26 }}>referralCode</CustomText>

                <View style={styles.referralInner}>
                    <TouchableOpacity onPress={handleClipboard} style={styles.copyBtn}>
                        <Feather name={'copy'} size={20} color={colors.white} />
                    </TouchableOpacity>

                    <View style={styles.codeBox}>
                        <CustomText>SARAH2024</CustomText>
                    </View>
                </View>

                <CustomButton
                    bag
                    title={'shareLink'}
                    style={{ borderColor: colors.purple?.concat('20') }}
                    transparent
                    textStyle={{ color: colors.purple }}
                    onPress={handleShareLink}
                />
            </View>

            <TitleViewAll title={'earningOverview'} />

            <FlatList
                data={dashboardData}
                keyExtractor={(item, index) => index.toString()}
                renderItem={renderItem}
                numColumns={2}
                contentContainerStyle={styles.gridContainer}
                columnWrapperStyle={styles.gridRow}
                scrollEnabled={false}
            />

            <BorderLine centerLine style={{ marginTop: 30 }} />

            <FlatList
                data={referalData}
                keyExtractor={(item, index) => index.toString()}
                renderItem={renderReferalData}
                contentContainerStyle={styles.referralList}
                scrollEnabled={false}

            />

            {
                orderButton?.map((item, index) => (
                    <TouchableOpacity onPress={() => handleMainNavigation(item?.name)} key={index} style={styles.orderItem}>
                        <View style={styles.orderIcon}>
                            <Feather name={item?.icon} size={20} color={colors.green} />
                        </View>

                        <CustomText xl semiBold>{item?.name}</CustomText>

                        <Ionicons
                            name={I18nManager.isRTL ? 'chevron-back' : 'chevron-forward'}
                            style={{ marginLeft: "auto" }}
                            size={18}
                            color={colors.gray}
                        />
                    </TouchableOpacity>
                ))
            }

            <CustomButton
                leftIcon={<MaterialIcons name={'logout'} size={22} color={colors.red} />}
                title={'logout'}
                style={styles.logoutBtn}
                textStyle={styles.logoutText}
                onPress={() => navigation.navigate('LoginScreen')}
            />
        </CustomScreenView>
    )
}

export default AccountScreen

const styles = StyleSheet.create({
    card: {
        width: "48%",
        alignItems: "flex-end",
        paddingVertical: 22,
        paddingHorizontal: 20,
        gap: 10,
        borderRadius: 16,
        borderWidth: 1,
    },
    row: {
        flexDirection: I18nManager.isRTL ? "row-reverse" : 'row',
        alignItems: "center",
        gap: 7
    },
    profileBox: {
        borderWidth: 1,
        padding: 15,
        borderRadius: 10,
        borderColor: colors.gray24,
        marginVertical: 15
    },
    profileHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 15
    },
    profileText: {
        margin: "auto",
        left: 35,
        gap: 5
    },
    avatar: {
        width: 64,
        height: 64,
        backgroundColor: colors.black,
        borderRadius: 50,
        alignItems: "center",
        justifyContent: "center"
    },
    referralBox: {
        marginBottom: 12,
        backgroundColor: colors.purple1,
        gap: 15,
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.purple2
    },
    referralInner: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%"
    },
    copyBtn: {
        width: 40,
        height: 40,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 12,
        backgroundColor: colors.purple
    },
    codeBox: {
        backgroundColor: colors.white,
        height: 40,
        width: "85%",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },
    gridContainer: {
        gap: 12
    },
    gridRow: {
        justifyContent: "space-between"
    },
    referralRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5
    },
    referralIcon: {
        marginLeft: "auto",
        width: 28,
        height: 28,
        borderRadius: 50,
        backgroundColor: colors.purple1,
        alignItems: "center",
        justifyContent: "center"
    },
    referralList: {
        gap: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
        backgroundColor: colors.white,
        elevation: 3,
        margin: 3,
        padding: 20,
        borderRadius: 16,
        marginVertical: 30
    },
    orderItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
        backgroundColor: colors.white,
        elevation: 3,
        margin: 3,
        padding: 20,
        borderRadius: 16,
        marginBottom: 10
    },
    orderIcon: {
        width: 40,
        height: 40,
        backgroundColor: colors.black,
        borderRadius: 50,
        alignItems: "center",
        justifyContent: "center"
    },
    logoutBtn: {
        backgroundColor: colors.red2,
        height: 50,
        marginTop: 20
    },
    logoutText: {
        color: colors.red,
        fontSize: 17
    }
})