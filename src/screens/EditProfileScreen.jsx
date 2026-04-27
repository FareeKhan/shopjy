import { StyleSheet, } from 'react-native'
import CustomScreenView from '../components/CustomScreenView'
import HeaderBox from '../components/HeaderBox'
import ShadowWrapper from '../components/ShadowWrapper'
import CustomText from '../components/CustomText'
import CustomInput from '../components/CustomInput'
import CustomButton from '../components/CustomButton'
import Feather from 'react-native-vector-icons/Feather'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { colors } from '../constants/color'
const EditProfileScreen = () => {
    return (
        <CustomScreenView>
            <HeaderBox
                title={'editProfile'}
            />

            <ShadowWrapper >
    
                <CustomText l medium>personalInfo</CustomText>


                <CustomInput
                    label={'firstName'}
                    placeholder={'firstName'}
                    style={{ marginTop: 20 }}
                    borderInput
                    user

                />


                <CustomInput
                    label={'lastName'}
                    placeholder={'lastName'}
                    style={{ marginTop: 20 }}
                    borderInput
                    user
                />

                <CustomInput
                    label={'phoneNumber'}
                    placeholder={'phoneNumber'}
                    style={{ marginTop: 20 }}
                    borderInput
                    phone
                />


                <CustomButton
                    style={{ marginTop: 40, height: 50 }}
                    title={'sendMsg'}
                    rightIcon={<Ionicons name={'save-outline'} size={20} color={colors.white} />}

                />
            </ShadowWrapper>


        </CustomScreenView>
    )
}

export default EditProfileScreen

const styles = StyleSheet.create({})