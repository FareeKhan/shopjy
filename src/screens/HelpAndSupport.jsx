import { Alert, Image, Linking, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomScreenView from '../components/CustomScreenView'
import HeaderBox from '../components/HeaderBox'
import { height, width } from '../constants/data'
import ShadowWrapper from '../components/ShadowWrapper'
import TitleIcon from '../components/TitleIcon'
import Feather from 'react-native-vector-icons/Feather'
import Ionicons from 'react-native-vector-icons/Ionicons'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import SwitchWithText from '../components/SwitchWithText'
import BorderLine from '../components/BorderLine'
import { colors } from '../constants/color'
import CustomText from '../components/CustomText'
import CustomInput from '../components/CustomInput'
import CustomButton from '../components/CustomButton'
import BottomSocialIcon from '../components/BottomSocialIcon'

const HelpAndSupport = () => {

const handleEmailOption = async () => {
    const url = 'mailto:mfaridgul01@gmail.com?subject=Support%20Request&body=Hello';

    try {
        const supported = await Linking.canOpenURL(url);

        if (supported) {
            await Linking.openURL(url);
        } else {
            Alert.alert('Error', 'No email app found on this device');
        }
    } catch (err) {
        console.log('Email error:', err);
    }
};

    return (
        <CustomScreenView>
            <HeaderBox
                title={'helpSupport'}
            />


            <Image source={require('../assets/images/Logo.png')} style={{ alignSelf: "center", width: width / 1.7, height: 80, marginVertical: 40 }} />



            <ShadowWrapper>
                <TitleIcon
                    leftTitle={'privacySetting'}
                    icon={<MaterialIcons name={'mail-outline'} size={20} color={colors.secondary} />}
                />
                <BorderLine centerLine mv style={{ height: 2 }} />
                <SwitchWithText
                    switchTitle={'contactOption'}
                    icon={<MaterialIcons name={'mail-outline'} size={16} color={colors.secondary} />}
                    arrow
                    subTitle={'Support@Shopajy.com'}
                    onPress={()=>handleEmailOption()}
                />
                <SwitchWithText
                    switchTitle={'rateApp'}
                    arrow
                    icon={<Feather name={'star'} size={16} color={colors.secondary} />}
                    subTitle={'rateAppStore'}
                    mb
                />
            </ShadowWrapper>



            <ShadowWrapper >
                <TitleIcon
                    leftTitle={'contactForm'}
                    icon={<MaterialIcons name={'mail-outline'} size={20} color={colors.secondary} />}
                />
                <BorderLine centerLine mv style={{ height: 2 }} />

                <CustomText l medium>personalInfo</CustomText>


                <CustomInput
                    label={'fullName'}
                    placeholder={'enterName'}
                    style={{ marginTop: 20 }}
                    borderInput
                    user

                />


                <CustomInput
                    label={'emailAddress'}
                    placeholder={'email@gmail.com'}
                    style={{ marginTop: 20 }}
                    borderInput
                    mail
                />

                <CustomInput
                    label={'subject'}
                    placeholder={'writeSubject'}
                    style={{ marginTop: 20 }}
                    borderInput
                />

                <CustomInput
                    label={'message'}
                    placeholder={'writeMsg'}
                    style={{ marginTop: 20 }}
                    borderInput
                    multiline
                    textAlignVertical='top'
                    inputStyle={{ height: 80 }}
                    inputContainer={{ height: 100 }}
                />

                <CustomButton
                    style={{ marginTop: 40, height: 50 }}
                    title={'sendMsg'}
                    leftIcon={<Feather name={'send'} size={20} color={colors.white} />}

                />
            </ShadowWrapper>



            <BottomSocialIcon
                showCopyrightText={false}
                mt
            />
        </CustomScreenView>
    )
}

export default HelpAndSupport

const styles = StyleSheet.create({})