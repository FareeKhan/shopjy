import { Image, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import CustomScreenView from '../components/CustomScreenView'
import HeaderBox from '../components/HeaderBox'
import CustomText from '../components/CustomText'
import CartData from '../components/CartData'
import { colors } from '../constants/color'
import { checkoutSummary, height, kitchenProducts, width } from '../constants/data'
import TitleViewAll from '../components/TitleViewAll'
import RecentlyViewed from '../components/RecentlyViewed'
import CustomInput from '../components/CustomInput'
import CustomButton from '../components/CustomButton'
import LabelValue from '../components/LabelValue'
import { fonts } from '../constants/fonts'
import BorderLine from '../components/BorderLine'
import TitleWithChangeColor from '../components/TitleWithChangeColor'
import EmptyData from '../components/EmptyData'
import { useSelector } from 'react-redux'
import DollarText from '../components/DollarText'
import { dollarSum, subTotalCalculation } from '../constants/helper'
import { useNavigation } from '@react-navigation/native'
import { showMessage } from 'react-native-flash-message'
import i18next from 'i18next'

const MyCartScreen = () => {
  const navigation = useNavigation()
  const cartData = useSelector((state) => state.cart.cart)
  const isCheckDataInCart = cartData?.length > 0

  const [promoCode, setPromoCode] = useState('')


  const handlePromoCode = () => {
    if (promoCode == '') {
      showMessage({
        type: 'danger',
        message: i18next.t('pleaseEnterPromo'),
      })
      return
    }
    setPromoCode('')
    showMessage({
      type: 'success',
      message: i18next.t('promoApplied'),

    })
  }
console.log('cartDatacartData',cartData)

  return (
    <View style={{ flex: 1 }} >
      <CustomScreenView style={{ backgroundColor: 'red', flex: 1 }} >
        <HeaderBox
          title={'ShoppingCart'}
          share
        />

        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 20, marginBottom: 10 }}>
          <CustomText xxl medium>ShoppingCart</CustomText>
          <View style={{ paddingHorizontal: 12, paddingVertical: 2, backgroundColor: colors.secondary, borderRadius: 10 }}>
            <CustomText s medium>{isCheckDataInCart > 0 ? cartData?.length : 0}</CustomText>
          </View>
        </View>

        <CartData
          data={cartData}
        />

        <BorderLine centerLine style={{ height: 0.8, marginTop: 15, marginBottom: 10 }} />

        <TitleViewAll
          title={'recentlyView'}
        />
        <RecentlyViewed
          data={kitchenProducts}
        />

      </CustomScreenView>




      {
        isCheckDataInCart &&
        <>
          <BorderLine style={{ height: 0.8, }} />

          <View style={styles.container}>
            <View style={styles.rowTop}>
              <CustomInput
                placeholder={'promoCode'}
                style={styles.input}
                borderInput
                inputContainer={styles.inputContainer}
                value={promoCode}
                onChangeText={setPromoCode}
              />
              <CustomButton
                title={'apply'}
                style={styles.applyButton}
                textStyle={styles.applyText}
                onPress={handlePromoCode}
              />
            </View>

            <LabelValue
              label={'subTotal'}
              value={subTotalCalculation(cartData)}
            />
            <LabelValue
              label={'shipping'}
              value={'Free'}
              percentage
            />

            <BorderLine centerLine style={styles.borderLine} />

            <LabelValue
              label={'total'}
              value={subTotalCalculation(cartData)}
              black
              style={styles.totalText}
              usdPrice={dollarSum(cartData)}
              usdRight
            />

            <View style={styles.rowBottom}>
              <CustomButton
                title={'payNow'}
                style={styles.bottomButton}
                textStyle={styles.bottomText}
                onPress={() => navigation.navigate('PaymentMethodScreen')}
              />

              <CustomButton
                title={'emptyState'}
                style={styles.bottomButton}
                textStyle={styles.bottomText}
              />
            </View>
          </View>

        </>
      }




    </View>
  )
}

export default MyCartScreen

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    backgroundColor: colors.white,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  rowTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  input: {
    width: "73%",
    borderRadius: 10,
    marginTop: 0,
    backgroundColor: 'red',
  },
  inputContainer: {
    height: 45,
    backgroundColor: colors.gray28,
  },
  applyButton: {
    width: "25%",
    height: 45,
    backgroundColor: colors.secondary,
  },
  applyText: {
    fontFamily: fonts.medium,
    color: colors.black,
  },
  borderLine: {
    marginBottom: 10,
  },
  totalText: {
    fontFamily: fonts.semiBold,
  },
  rowBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 15,
  },
  bottomButton: {
    width: "48%",
    borderRadius: 50,
    backgroundColor: colors.gray23,
    height: 50,
  },
  bottomText: {
    fontSize: 17,
  },
});