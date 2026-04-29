import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomScreenView from '../components/CustomScreenView'
import CustomText from '../components/CustomText'
import HeaderBox from '../components/HeaderBox'
import EmptyData from '../components/EmptyData'
import { height, kitchenProducts, width } from '../constants/data'
import { colors } from '../constants/color'
import CartData from '../components/CartData'
import CustomButton from '../components/CustomButton'
import BorderLine from '../components/BorderLine'
import { useDispatch, useSelector } from 'react-redux'
import { addToFavorites } from '../redux/reducers/AddFavorite'

const FavoriteScreen = ({navigation}) => {
    const favoriteItems = useSelector((state) => state?.favorite?.favorites)


    return (
        <View style={{ flex: 1 }}>
            <CustomScreenView>
                <HeaderBox
                    title={'favorite'}
                    share
                />

                {
                    favoriteItems?.length > 0 ?
                        <CartData
                            data={favoriteItems}
                            isFavorite
                            removeCounter={false}
                        />

                        :

                        <EmptyData
                            imagePath={require('../assets/images/emptyHeart.png')}
                            title={'foundSomthing'}
                            colorText={'loveYet'}
                            subTitle={'saveProduct'}
                            style={{ width: "90%" }}
                            button
                            onPress={()=>navigation.navigate('BottomTabNavigation')}
                            containerStyle={{ marginTop: height / 10 }}
                        />
                }

                {
                    favoriteItems?.length > 0 &&

                    <CustomButton
                        title={'addAll'}
                        arrow
                        style={{ width: "90%", borderRadius: 50, height: 50, alignSelf: "center" }}
                    />
                }


            </CustomScreenView>
        </View>
    )
}

export default FavoriteScreen

const styles = StyleSheet.create({})