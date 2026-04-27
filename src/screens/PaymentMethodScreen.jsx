import { StyleSheet, View, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import CustomScreenView from '../components/CustomScreenView'
import ShadowWrapper from '../components/ShadowWrapper'
import { colors } from '../constants/color'
import CustomText from '../components/CustomText'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'
import Ionicons from 'react-native-vector-icons/Ionicons'
import DollarText from '../components/DollarText'
import BorderLine from '../components/BorderLine'
import { paymentMethodsData } from '../constants/data'
import CustomButton from '../components/CustomButton'
import PriceSymbol from '../components/PriceSymbol'
import { fonts } from '../constants/fonts'
import PriceWithUsdValue from '../components/PriceWithUsdValue'
import { dollarSum, subTotalCalculation } from '../constants/helper'
import { useSelector } from 'react-redux'
import { useNavigation } from '@react-navigation/native'

const PaymentMethodScreen = () => {
  const navigation = useNavigation()
  const cartData = useSelector((state) => state.cart.cart)

  const [selectedMethod, setSelectedMethod] = useState(1);


  const renderIcon = (library, name, color) => {
    switch (library) {
      case 'MaterialCommunityIcons':
        return <MaterialCommunityIcons name={name} size={24} color={color} />;
      case 'FontAwesome5':
        return <FontAwesome5 name={name} size={22} color={color} />;
      case 'Ionicons':
        return <Ionicons name={name} size={24} color={color} />;
      default:
        return null;
    }
  };



  const handlePayment = () => {
    switch (selectedMethod) {
      case 1: {
        navigation.navigate('ShamCashScreen')
        return
      }
      case 2: {
        navigation.navigate('CashOnDeliveryScreen')
        return
      }
      case 3: {
        navigation.navigate('CardPaymentScreen')
        return
      } case 4: {
        navigation.navigate('ApplePayScreen')
        return
      }
      default: {
        return
      }

    }
  }
  return (
    <CustomScreenView>

      {/* Main Title Section */}
      <View style={styles.headerTextContainer}>
        <CustomText style={styles.mainTitle} bold xxxl>Select Payment Method</CustomText>
        <CustomText style={styles.subTitleAr} medium gray>اختر طريقة الدفع</CustomText>
      </View>

      {/* Total Amount Card */}
      <ShadowWrapper style={styles.totalCard}>
        <CustomText bold gray21>totalAmount</CustomText>
        <PriceWithUsdValue
          price={subTotalCalculation(cartData)}
          usdPrice={dollarSum(cartData)}
          usdRight
        />

      </ShadowWrapper>

      {/* Payment Methods List */}
      {paymentMethodsData.map((item) => (
        <TouchableOpacity
          key={item.id}
          activeOpacity={0.8}
          onPress={() => setSelectedMethod(item.id)}
        >
          <ShadowWrapper style={[
            styles.methodCard,
            selectedMethod === item.id && styles.selectedBorder
          ]}>
            <View style={styles.methodTopRow}>
              <View style={{ flex: 1 }}>
                <CustomText bold xl style={{ color: colors.gray23 }}>{item.title}</CustomText>
                <CustomText s gray21 style={{ marginTop: 4 }}>{item.subTitle}</CustomText>
              </View>
              <View style={[styles.iconContainer, { backgroundColor: item.iconBg }]}>
                {renderIcon(item.iconLibrary, item.iconName, item.iconColor)}
              </View>
            </View>

            <BorderLine centerLine mv />

            <View style={styles.methodBottomRow}>
              <CustomText s gray21>{item.feeLabel}</CustomText>
              <CustomText bold s style={{ color: item.feeValue === 'free' ? colors.green1 : colors.orange3 }}>
                {item.feeValue}
              </CustomText>
            </View>
          </ShadowWrapper>



        </TouchableOpacity>
      ))}


      <CustomButton
        title={'proceedPayment'}
        increaseHeight
        style={{ marginVertical: 25 }}
        onPress={handlePayment}

      />

      <CustomButton
        title={'back'}
        increaseHeight
        transparent
        onPress={() => navigation.goBack()}
      />
    </CustomScreenView>
  )
}

export default PaymentMethodScreen

const styles = StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  headerTextContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  mainTitle: {
    color: colors.gray23,
    fontSize: 26,
  },
  subTitleAr: {
    marginTop: 5,
    fontSize: 16,
  },
  totalCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingVertical: 25,
  },
  methodCard: {
    marginTop: 15,
    padding: 15,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedBorder: {
    borderColor: colors.secondary,
  },
  methodTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: colors.gray14,
    marginVertical: 15,
  },
  methodBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  }
})