import { I18nManager, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { colors } from '../constants/color'
import CustomText from './CustomText'
import { fonts } from '../constants/fonts'
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import Feather from 'react-native-vector-icons/Feather'
import { useNavigation } from '@react-navigation/native'

const HeaderBox = ({ title, logo, bell, cart, share, threeLines, backPress, isBack = true, centerText = true, setting, style, onPressRightIcon, rightIcon }) => {
    const navigation = useNavigation()

    const handleBellIcon = () => {
        navigation.navigate('NotificationScreen')
    }
    const handleSettingIcon = () => {
        navigation.navigate('HelpCenterScreen')
    }

    return (
        <View style={[{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }, style]}>

            {
                isBack &&
                <TouchableOpacity onPress={backPress ? backPress : () => navigation.goBack()} >
                    <MaterialIcons name={I18nManager.isRTL ? 'arrow-forward' : 'arrow-back'} size={30} color={colors.black} />
                </TouchableOpacity>
            }

            {
                threeLines &&
                <TouchableOpacity onPress={()=> navigation.openDrawer()}>
                    <Ionicons name={'menu-outline'} size={30} color={colors.black} />
                </TouchableOpacity>
            }
            {
                title &&
                <CustomText style={[{ fontSize: 20, }, centerText && { margin: "auto", }, isBack && { right: 10 }]}>{title}</CustomText>
            }

            {
                logo &&
                <View>
                    <Image source={require('../assets/images/smallLogo.png')} />
                </View>
            }

            {
                bell &&
                <TouchableOpacity onPress={handleBellIcon} hitSlop={10}>
                    <SimpleLineIcons name="bell" size={20} color={colors.black} />
                </TouchableOpacity>
            }

            {
                setting &&
                <TouchableOpacity onPress={handleSettingIcon} hitSlop={10} style={{ marginLeft: "auto" }}>
                    <Feather name="settings" size={20} color={colors.black} />
                </TouchableOpacity>
            }
            {
                rightIcon &&
                <TouchableOpacity onPress={onPressRightIcon} hitSlop={10} >
                    {rightIcon}
                </TouchableOpacity>
            }
            {
                cart &&
                <TouchableOpacity onPress={() => navigation.navigate('MyCartScreen')}>
                    <Ionicons name={'cart-outline'} size={25} color={colors.black} />
                </TouchableOpacity>
            }

            {
                share &&
                <TouchableOpacity>
                    <Feather name={'share-2'} size={25} color={colors.black} />
                </TouchableOpacity>
            }

        </View>
    )
}

export default HeaderBox

const styles = StyleSheet.create({})