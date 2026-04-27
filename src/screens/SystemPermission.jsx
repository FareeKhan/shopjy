import { StyleSheet, View } from 'react-native'
import React, { useState } from 'react'
import CustomScreenView from '../components/CustomScreenView'
import HeaderBox from '../components/HeaderBox'
import ShadowWrapper from '../components/ShadowWrapper'
import SwitchWithText from '../components/SwitchWithText'
import Ionicons from 'react-native-vector-icons/Ionicons'
import Feather from 'react-native-vector-icons/Feather'
import { colors } from '../constants/color'
import CustomText from '../components/CustomText'

const SystemPermission = () => {
    const [isLocation, setIsLocation] = useState(false)
    const [isCamera, setIsCamera] = useState(false)
    const [isStorage, setIsStorage] = useState(false)

    return (
        <CustomScreenView>
            <HeaderBox
                title={'systemPermission'}
            />

            <ShadowWrapper>
                <SwitchWithText
                    setIsEnabled={setIsLocation}
                    isEnabled={isLocation}
                    switchTitle={'location'}
                    subTitle={'accurateAddress'}
                    icon={<Ionicons name={'location-outline'} size={18} color={colors.secondary} />}
                />

                <SwitchWithText
                    setIsEnabled={setIsCamera}
                    isEnabled={isCamera}
                    switchTitle={'camera'}
                    subTitle={'photoProduct'}
                    icon={<Feather name={'camera'} size={15} color={colors.secondary} />}
                />

                <SwitchWithText
                    setIsEnabled={setIsStorage}
                    isEnabled={isStorage}
                    switchTitle={'storage'}
                    subTitle={'savePhoto'}
                    mb
                    icon={<Feather name={'inbox'} size={15} color={colors.secondary} />}
                />
            </ShadowWrapper>

            <View style={styles.modifyBox}>
                <CustomText style={styles.modifyText} bold xl>
                    modifyTime
                </CustomText>
            </View>

        </CustomScreenView>
    )
}

export default SystemPermission

const styles = StyleSheet.create({
    modifyBox: {
        backgroundColor: colors.secondary4,
        paddingVertical: 10,
        paddingHorizontal: 50,
        marginTop: 25,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.secondary2,
    },
    modifyText: {
        textAlign: 'center',
        lineHeight: 23,
    }
})