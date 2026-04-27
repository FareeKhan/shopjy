import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomScreenView from '../components/CustomScreenView'
import HeaderBox from '../components/HeaderBox'
import ShadowWrapper from '../components/ShadowWrapper'
import CustomText from '../components/CustomText'
import BorderLine from '../components/BorderLine'
import CustomInput from '../components/CustomInput'
import { height } from '../constants/data'
import { colors } from '../constants/color'
import Ionicons from 'react-native-vector-icons/Ionicons'
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons'
import Feather from 'react-native-vector-icons/Feather'
import CustomButton from '../components/CustomButton'


//   "influencerRegisteration":"Influencer Registeration",
//   "influencerRegisterationRequest":"Influencer Registeration Request",

const InfluencerRegisterationScreen = () => {
    return (
        <CustomScreenView>
            <HeaderBox
                title={'influencerRegisteration'}
            />


            <ShadowWrapper>
                <CustomText semiBold style={{ fontSize: 17, textAlign: 'center' }}>influencerRegisterationRequest</CustomText>
                <BorderLine centerLine mv style={{ marginTop: 20, marginBottom: 25 }} />

                <CustomText semiBold >personalInfo</CustomText>

                <CustomInput
                    label={'fullName'}
                    placeholder={'writeNameHere'}
                    user
                    borderInput
                    security
                    steric
                />


                <CustomInput
                    label={'emailAddress'}
                    placeholder={'email@gmail.com'}
                    mail
                    borderInput
                    security
                    mt
                    steric
                />

                <CustomInput
                    label={'phoneNumber'}
                    placeholder={'+963 11223344'}
                    phone
                    borderInput
                    security
                    mt
                    steric
                />

                <CustomInput
                    label={'city'}
                    placeholder={'enterCity'}
                    location
                    borderInput
                    security
                    mt
                    steric
                />



                <BorderLine centerLine mv style={{ marginTop: 20, }} />
                <CustomText semiBold >socialMedia</CustomText>

                <CustomInput
                    label={'instagramLink'}
                    placeholder={'instagramLink'}
                    borderInput
                    mt
                    rightIcon={<Ionicons name={'logo-instagram'} size={20} color={colors.gray4} />}

                />


                <CustomInput
                    label={'facebookLink'}
                    placeholder={'facebookLink'}
                    borderInput
                    security
                    mt
                    rightIcon={<SimpleLineIcons name={'social-facebook'} size={20} color={colors.gray4} />}

                />


                <CustomInput
                    label={'youtubeLink'}
                    placeholder={'youtubeLink'}
                    borderInput
                    security
                    mt
                    rightIcon={<Feather name={'youtube'} size={20} color={colors.gray4} />}

                />

                <CustomInput
                    label={'otherPlatform'}
                    placeholder={'otherPlatform'}
                    borderInput
                    security
                    mt
                    rightIcon={<Feather name={'user'} size={20} color={colors.gray4} />}
                />

                <BorderLine centerLine mv style={{ marginTop: 20, }} />

                <CustomText semiBold >audienceActivity</CustomText>

                <CustomInput
                    label={'followerCount'}
                    placeholder={'100k'}
                    borderInput
                    security
                    mt
                    rightIcon={<Feather name={'star'} size={20} color={colors.gray4} />}
                />


                <CustomInput
                    label={'additionalDetails'}
                    placeholder={'descriptionContent'}
                    borderInput
                    security
                    mt
                    multiline
                    textAlignVertical={'top'}
                    inputContainer={{ height: 100 }}
                    inputStyle={{ height: 90 }}

                />

                <CustomButton
                    title={'submitRequest'}
                    style={{ height: 50, backgroundColor: colors.purple2, marginTop: 30 }}
                    textStyle={{ color: colors.purple, fontSize: 16 }}
                />

            </ShadowWrapper>
        </CustomScreenView>
    )
}

export default InfluencerRegisterationScreen

const styles = StyleSheet.create({})