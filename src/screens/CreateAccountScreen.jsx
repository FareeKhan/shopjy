import { StyleSheet,  TouchableOpacity, View } from 'react-native'
import React from 'react'
import CustomScreenView from '../components/CustomScreenView'
import ShadowWrapper from '../components/ShadowWrapper'
import CustomText from '../components/CustomText'
import { colors } from '../constants/color'
import BorderLine from '../components/BorderLine'
import CustomInput from '../components/CustomInput'
import CustomButton from '../components/CustomButton'
import RemoteImage from '../components/RemoteImage'
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'
import { fonts } from '../constants/fonts'
import HeaderBox from '../components/HeaderBox'


const CreateAccountScreen = () => {
    return (
        <CustomScreenView>
             
             <HeaderBox 
             title={'createAcc'}
             />


            <ShadowWrapper>
                <CustomText style={{ fontSize: 22, textAlign: 'center', marginBottom: 5 }} semiBold>createAccount</CustomText>
                <CustomText style={{ color: colors.black3, textAlign: 'center' }}>regNewAccount</CustomText>

                <BorderLine centerLine mv />

                <CustomText bold xl style={{ marginBottom: 15 }}>personalInfo</CustomText>


                <CustomInput
                    label={'fullName'}
                    placeholder={'writeNameHere'}
                    borderInput
                    mail
                    inputContainer={{ marginBottom: 20 }}
                />

                <CustomInput
                    label={'emailAddress'}
                    placeholder={'email@gmail.com'}
                    borderInput
                    mail
                    inputContainer={{ marginBottom: 20 }}

                />

                <CustomInput
                    label={'password'}
                    placeholder={'password'}
                    borderInput
                    eye
                    inputContainer={{ marginBottom: 20 }}

                />


                <CustomInput
                    label={'confirmPassword'}
                    placeholder={'confirmPassword'}
                    borderInput
                    eye
                    inputContainer={{ marginBottom: 20 }}

                />


                <CustomButton
                    title={'createAcc'}
                />


                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginVertical: 20 }}>
                    <View style={{ width: '46%', height: 1, backgroundColor: colors.gray4 }} />
                    <CustomText medium style={{ color: colors.secondary }}>or</CustomText>
                    <View style={{ width: '46%', height: 1, backgroundColor: colors.gray4 }} />
                </View>



                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                    <TouchableOpacity style={{ width: "48%", backgroundColor: colors.gray25, borderWidth: 1, borderColor: colors.gray5, borderRadius: 10, padding: 8, justifyContent: "space-between", alignItems: "center" }}>
                        <RemoteImage
                            uri={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWIl8zC8WAMHi5JVmKUb3YVvZd5gvoCdy-NQ&s'}
                            style={{ width: 30, height: 30 }}
                            resizeMode='contain'
                        />
                    </TouchableOpacity>
                    <TouchableOpacity style={{ width: "48%", backgroundColor: colors.gray25, borderWidth: 1, borderColor: colors.gray5, borderRadius: 10, padding: 8, justifyContent: "space-between", alignItems: "center" }}>
                        <SimpleLineIcons name={'social-facebook'} size={30} color={colors.blue} />
                    </TouchableOpacity>
                </View>


                <CustomButton
                    leftIcon={<FontAwesome5 name={'chess-queen'} size={20} color={colors.purple} />}
                    style={{ backgroundColor: colors.purple2, height: 50, marginTop: 20, marginBottom: 30 }}
                    title={'regInfluencer'}
                    textStyle={{ fontFamily: fonts.semiBold, fontSize: 16, color: colors.purple }}
                />


                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5 }}>
                    <CustomText medium>alreadyAccount</CustomText>
                    <TouchableOpacity>
                        <CustomText medium style={{ color: colors.secondary }}>login</CustomText>
                    </TouchableOpacity>
                </View>



            </ShadowWrapper>



        </CustomScreenView>
    )
}

export default CreateAccountScreen

const styles = StyleSheet.create({})

