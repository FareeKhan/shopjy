import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import OnBoardingScreen from './src/screens/OnBoardingScreen'
import HomeScreen from './src/screens/HomeScreen'
import SearchScreen from './src/screens/SearchScreen'
import FavoriteScreen from './src/screens/FavoriteScreen'
import MyCartScreen from './src/screens/MyCartScreen'
import ProductScreen from './src/screens/ProductDetailScreen'
import AccountScreen from './src/screens/AccountScreen'
import ReferalLinkScreen from './src/screens/ReferalLinkScreen'
import EarningHistory from './src/screens/EarningHistory'
import MyOrdersScreen from './src/screens/MyOrdersScreen'
import PaymentAddress from './src/screens/PaymentAddress'
import SettingScreen from './src/screens/SettingScreen'
import SystemPermission from './src/screens/SystemPermission'
import TermsAndCondition from './src/screens/TermsAndCondition'
import AboutApp from './src/screens/AboutApp'
import HelpAndSupport from './src/screens/HelpAndSupport'
import EditProfileScreen from './src/screens/EditProfileScreen'
import AddNewAddressScreen from './src/screens/AddNewAddressScreen'
import LoginScreen from './src/screens/LoginScreen'
import CreateAccountScreen from './src/screens/CreateAccountScreen'
import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen'
import OTPScreen from './src/screens/OTPScreen'
import PasswordResetScreen from './src/screens/PasswordResetScreen'
import InfluencerRegisterationScreen from './src/screens/InfluencerRegisterationScreen'
import ConfirmationScreen from './src/screens/ConfirmationScreen'
import PaymentMethodScreen from './src/screens/PaymentMethodScreen'
import ShamCashScreen from './src/screens/ShamCashScreen'
import ShamCashPaymentVerification from './src/screens/ShamCashPaymentVerification'
import CashOnDeliveryScreen from './src/screens/CashOnDeliveryScreen'
import CardPaymentScreen from './src/screens/CardPaymentScreen'
import ApplePayScreen from './src/screens/ApplePayScreen'
import AddNewCardScreen from './src/screens/AddNewCardScreen'
import OrderDetailScreen from './src/screens/OrderDetailScreen'
import ReelsScreen from './src/screens/ReelsScreen'
import { AppNavigation } from './src/navigation/AppNavigation'
import { NavigationContainer } from '@react-navigation/native'
import { Provider } from 'react-redux'
import { store } from './src/redux/store'
import Toast from 'react-native-toast-message';

import FlashMessage from "react-native-flash-message";

const App = () => {
  return (
    // <OnBoardingScreen />
    <Provider store={store}>

        <NavigationContainer>
          {/* <HomeScreen /> */}
          {/* <SearchScreen /> */}
          {/* <MyCartScreen /> */}
          {/* <FavoriteScreen /> */}
          {/* <FavoriteScreen /> */}
          {/* <ProductScreen /> */}
          {/* <AccountScreen /> */}
          {/* <ReferalLinkScreen /> */}
          {/* <EarningHistory /> */}
          {/* <MyOrdersScreen /> */}
          {/* <PaymentAddress /> */}
          {/* <SettingScreen /> */}
          {/* <SystemPermission /> */}
          {/* <TermsAndCondition /> */}
          {/* <AboutApp /> */}
          {/* <HelpAndSupport /> */}
          {/* <EditProfileScreen /> */}
          {/* <AddNewAddressScreen /> */}
          {/* <LoginScreen /> */}
          {/* <CreateAccountScreen /> */}
          {/* <ForgotPasswordScreen /> */}
          {/* <OTPScreen /> */}
          {/* <PasswordResetScreen /> */}
          {/* <InfluencerRegisterationScreen /> */}
          {/* <ConfirmationScreen /> */}
          {/* <PaymentMethodScreen /> */}
          {/* <ShamCashScreen /> */}
          {/* <ShamCashPaymentVerification /> */}
          {/* <CashOnDeliveryScreen /> */}
          {/* <CardPaymentScreen /> */}
          {/* <ApplePayScreen /> */}
          {/* <AddNewCardScreen /> */}
          {/* <OrderDetailScreen /> */}
          {/* <AppNavigation /> */}
          <ReelsScreen />
                <FlashMessage position="top" />

        </NavigationContainer>
    </Provider>

  )
}

export default App

const styles = StyleSheet.create({})