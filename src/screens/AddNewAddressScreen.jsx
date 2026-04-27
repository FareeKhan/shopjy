import { Image, StyleSheet, TouchableOpacity, View, } from 'react-native'
import CustomScreenView from '../components/CustomScreenView'
import HeaderBox from '../components/HeaderBox'
import ShadowWrapper from '../components/ShadowWrapper'
import CustomText from '../components/CustomText'
import CustomInput from '../components/CustomInput'
import TwoHalfButtons from '../components/TwoHalfButtons'
import CustomButton from '../components/CustomButton'
import Feather from 'react-native-vector-icons/Feather'
import Ionicons from 'react-native-vector-icons/Ionicons'
import Entypo from 'react-native-vector-icons/Entypo'
import { colors } from '../constants/color'
import { useEffect, useState } from 'react'
import ImagePicker from 'react-native-image-crop-picker';
import { height } from '../constants/data'
import MapView, { Marker } from 'react-native-maps'
import { GOOGLE_API } from '../constants/helper'
import { showMessage } from 'react-native-flash-message'
import i18next from 'i18next'


const AddNewAddressScreen = () => {

    const [selectedAddressType, setSelectedAddressType] = useState('home')
    const [buildingImage, setBuildingImage] = useState('')
    const [address, setAddress] = useState('')
    const [region, setRegion] = useState({
        latitude: 37.78825,
        longitude: -122.4324,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    })

    useEffect(() => {
        getAddressFromCoords()
    }, [region?.latitude])

    const handlePhoto = () => {
        ImagePicker.openPicker({
            width: 300,
            height: 400,
            cropping: true,
        }).then(image => {
            setBuildingImage(image?.path)
        });
    }

    const getAddressFromCoords = async () => {
        try {
            const response = await fetch(
                `https://maps.googleapis.com/maps/api/geocode/json?latlng=${region?.latitude},${region?.longitude}&key=${GOOGLE_API}`
            );

            const data = await response.json();

            if (data.results && data.results.length > 0) {
                const formattedAddress = data.results[0].formatted_address;
                setAddress(formattedAddress);
            }
        } catch (error) {
            console.log("Geocoding error:", error);
        }
    };

    const handleAddress = ()=>{
      showMessage({
        type:"success",
        message:i18next.t('addressSave')
      })
    }

    return (
        <CustomScreenView>
            <HeaderBox
                title={'addNewAddress'}
            />

            <ShadowWrapper >

                <CustomText l medium>addAddresss</CustomText>


                <View style={styles.mapContainer}>
                    <MapView
                        style={styles.map}
                        initialRegion={region}
                        onPress={(e) => {
                            const { latitude, longitude } = e.nativeEvent.coordinate;
                            setRegion((prev) => ({
                                ...prev,
                                latitude,
                                longitude,
                            }));
                        }}
                        onRegionChangeComplete={(newRegion) => {
                            setRegion(newRegion);
                        }}
                    >
                        <Marker
                            coordinate={{
                                latitude: region.latitude,
                                longitude: region.longitude,
                            }}
                            draggable
                            onDragEnd={(e) => {
                                const { latitude, longitude } = e.nativeEvent.coordinate
                                setRegion((prev) => ({
                                    ...prev,
                                    latitude,
                                    longitude,
                                }))
                            }}


                        />
                    </MapView>
                </View>


                <CustomInput
                    label={'streetName'}
                    placeholder={'addStreet'}
                    borderInput
                    location

                />


                <CustomInput
                    label={'buildingName'}
                    placeholder={'AddbuildingName'}
                    borderInput
                    building
                />

                <CustomInput
                    label={'floorName'}
                    placeholder={'AddfloorName'}
                    borderInput
                />

                <CustomInput
                    label={'fullAddress'}
                    placeholder={'fullAddress'}
                    borderInput
                    value={address}
                    onChangeText={setAddress}
                />


                <TwoHalfButtons
                    leftButtonTitle={'home'}
                    rightButtonTitle={'office'}
                    selectedBtn={selectedAddressType}
                    leftOnPress={() => setSelectedAddressType('home')}
                    rightOnPress={() => setSelectedAddressType('office')}
                    black
                    leftBtnIcon={<Ionicons name={'home-outline'} size={20} color={colors.black} />}
                    rightBtnIcon={<Entypo name={'text-document'} size={20} color={colors.white} />}
                />

                <CustomInput
                    label={'additionalInstruction'}
                    placeholder={'addInstructionCourier'}
                    style={{ marginTop: 20 }}
                    borderInput
                />


                <View>
                    <CustomText medium style={{ color: colors.gray21, marginTop: 20 }}  >attatchPhoto</CustomText>

                    {
                        buildingImage ?
                            <View>

                                <Image borderRadius={10} source={{ uri: buildingImage }} style={{ width: "100%", height: 200, marginTop: 10 }} resizeMode='stretch' />

                                <TouchableOpacity onPress={() => setBuildingImage('')} style={{ borderWidth: 1, borderRadius: 50, position: "absolute", right: 0, borderColor: colors.secondary, backgroundColor: colors.white }}>
                                    <Entypo name={'cross'} color={colors.red} size={20} />
                                </TouchableOpacity>
                            </View>

                            :
                            <TouchableOpacity onPress={handlePhoto} style={{ borderWidth: 1, borderColor: colors.gray24, marginTop: 10, alignItems: "center", justifyContent: "center", height: 120, borderRadius: 10 }}>
                                <View style={{ alignItems: "center", alignSelf: "center", gap: 10 }}>
                                    <Feather name={'upload'} color={colors.gray3} size={30} />
                                    <CustomText medium style={{ textAlign: 'center' }} l>clickUpload</CustomText>
                                </View>
                            </TouchableOpacity>
                    }

                </View>


                <CustomButton
                    style={{ marginTop: 40, height: 50 }}
                    title={'saveChanges'}
                    rightIcon={<Ionicons name={'save-outline'} size={20} color={colors.white} />}
                    onPress={handleAddress}

                />
            </ShadowWrapper>


        </CustomScreenView>
    )
}

export default AddNewAddressScreen

const styles = StyleSheet.create({
    mapContainer: {
        borderRadius: 10,
            overflow: 'hidden', // 👈 IMPORTANT
            marginTop:15


    },
    map: {
        height: height / 5,
        width: "100%",

    },
})