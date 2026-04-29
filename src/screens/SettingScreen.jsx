import { StyleSheet, Switch, Text, View } from 'react-native'
import React, { useState } from 'react'
import CustomScreenView from '../components/CustomScreenView'
import HeaderBox from '../components/HeaderBox'
import ShadowWrapper from '../components/ShadowWrapper'
import SwitchWithText from '../components/SwitchWithText'
import TitleIcon from '../components/TitleIcon'
import CustomText from '../components/CustomText'
import EvilIcons from 'react-native-vector-icons/EvilIcons'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import { colors } from '../constants/color'
import BorderLine from '../components/BorderLine'
import { height } from '../constants/data'
import Feather from 'react-native-vector-icons/Feather'
import Ionicons from 'react-native-vector-icons/Ionicons'
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons'

const SettingScreen = ({ navigation }) => {
    const [isPushNotification, setIsPushNotification] = useState(false);
    const [isEmailEnable, setIsEmailEnable] = useState(false);

    return (
        <CustomScreenView>
            <HeaderBox
                title={'setting'}
            />

            <ShadowWrapper>
                <TitleIcon
                    leftTitle={'notification'}
                    icon={<EvilIcons name={'bell'} size={25} color={colors.secondary} />}
                />
                <BorderLine centerLine mv style={{ height: 2 }} />
                <SwitchWithText
                    setIsEnabled={setIsPushNotification}
                    isEnabled={isPushNotification}
                    switchTitle={'pushNotification'}
                    icon={<EvilIcons name={'bell'} size={18} color={colors.secondary} />}

                />

                <SwitchWithText
                    setIsEnabled={setIsEmailEnable}
                    isEnabled={isEmailEnable}
                    switchTitle={'rcvViaMail'}
                    mb
                    icon={<MaterialIcons name={'forward-to-inbox'} size={15} color={colors.secondary} />}
                />

            </ShadowWrapper>

            <ShadowWrapper>
                <TitleIcon
                    leftTitle={'privacySetting'}
                    icon={<Feather name={'shield'} size={20} color={colors.secondary} />}
                />
                <BorderLine centerLine mv style={{ height: 2 }} />
                <SwitchWithText
                    switchTitle={'systemPermission'}
                    icon={<Feather name={'smartphone'} size={16} color={colors.secondary} />}
                    arrow
                    onPress={() => navigation.navigate('SystemPermission')}
                />

                <SwitchWithText
                    switchTitle={'termsCondition'}
                    arrow
                    icon={<Ionicons name={'document-text-outline'} size={16} color={colors.secondary} />}
                    onPress={() => navigation.navigate('TermsAndCondition', {
                        screen: "terms"
                    })}

                />
                <SwitchWithText
                    switchTitle={'privacyPolicy'}
                    mb
                    arrow
                    icon={<Feather name={'unlock'} size={15} color={colors.secondary} />}
                    onPress={() => navigation.navigate('TermsAndCondition')}

                />
            </ShadowWrapper>

            <ShadowWrapper>
                <TitleIcon
                    leftTitle={'aboutApp'}
                    icon={<Feather name={'info'} size={20} color={colors.secondary} />}
                />
                <BorderLine centerLine mv style={{ height: 2 }} />
                <SwitchWithText
                    switchTitle={'aboutShopjy'}
                    icon={<Feather name={'info'} size={16} color={colors.secondary} />}
                    arrow
                    onPress={() => navigation.navigate('AboutApp')}
                />

                <SwitchWithText
                    switchTitle={'helpAndSupport'}
                    arrow
                    icon={<SimpleLineIcons name={'question'} size={16} color={colors.secondary} />}
                    mb
                    onPress={() => navigation.navigate('HelpAndSupport')}
                />

                <BorderLine centerLine mv />

                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                    <CustomText medium>version</CustomText>
                    <CustomText medium>1.0.0</CustomText>
                </View>
            </ShadowWrapper>

        </CustomScreenView>
    )
}

export default SettingScreen

const styles = StyleSheet.create({})
