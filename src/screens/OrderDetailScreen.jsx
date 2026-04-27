import React from 'react';
import { StyleSheet, View, TouchableOpacity, Dimensions } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import CustomScreenView from '../components/CustomScreenView';
import TrackingOrderMap from '../components/TrackingOrderMap';
import OrderDetail from '../components/OrderDetail';
import ShadowWrapper from '../components/ShadowWrapper';
import CustomText from '../components/CustomText';
import HeaderBox from '../components/HeaderBox';
import { colors } from '../constants/color';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width, height } = Dimensions.get('window');


const cartData = [
    {
        id: 'k1',
        title: 'Granite Non-Stick',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl-jiiIiAe_WilZoS97_apw7W0GPxskPNxyw&s',
        price: 12000,
        discountPrice: 8500,
        color: 'Black',
        size: 'L',
        usdEquivalent: '60.00',
        quantity: 1,
        description: 'High-quality wireless headphones with active noise cancellation. Up to 30 hours of battery life with clear high-definition sound. Perfect for music and calls.'
    },
    {
        id: 'k2',
        title: 'Professional Chef Pan',
        image: 'https://nestasia.in/cdn/shop/collections/Terrazzo_kitchen_roll_full_product.jpg?v=1768565707',
        price: 3100,
        discountPrice: 2400,
        color: 'Charcoal',
        size: 'XS',
        usdEquivalent: '17.00',
        quantity: 1,
        description: 'Durable chef pan designed for everyday cooking. Even heat distribution with a comfortable grip handle. Ideal for sautéing and frying.'
    }
];
const OrderDetailScreen = ({ route }) => {

    const { screen } = route?.params || ''

    const initialRegion = {
        latitude: 33.5138,
        longitude: 36.2765,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
    };

    return (
        <CustomScreenView>
            <HeaderBox title="trackOrder" />

            {
                screen == 'OrderDetail' ?
                    <OrderDetail
                        data={cartData}
                    />
                    :
                    <TrackingOrderMap
                        initialRegion={initialRegion}

                    />
            }

        </CustomScreenView>
    );
};

export default OrderDetailScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        width: "100%",
        height: height / 4,
        borderRadius: 10,
        overflow: "hidden",
        marginTop: 10
    },
    overlayContainer: {
        flex: 1,
        justifyContent: 'space-between',
    },
    courierCard: {
        backgroundColor: colors.white,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10
    },
    iconCircle: {
        width: 40,
        height: 40,
        borderRadius: 25,
        backgroundColor: colors.black, // Matching Aramex icon style
        justifyContent: 'center',
        alignItems: 'center',
    },
    floatInfo: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 15,
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '90%',
        position: 'absolute',
        top: height * 0.4, // Positioned over map
    },
    orderSummaryCard: {
        backgroundColor: colors.white,
        borderRadius: 24,
        padding: 20,
        marginBottom: 20,
    },
    statusBadge: {
        backgroundColor: colors.green,
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 12,
    },
    deliveryEstimateBox: {
        backgroundColor: '#E6F9F3', // Light green bg
        borderRadius: 18,
        padding: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10
    },
    timeCircle: {
        width: 45,
        height: 45,
        borderRadius: 27,
        backgroundColor: colors.black,
        justifyContent: 'center',
        alignItems: 'center',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    courierMarker: {
        backgroundColor: colors.green,
        padding: 8,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: colors.white,
    },
    destMarker: {
        backgroundColor: colors.black,
        padding: 8,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: colors.white,
    }
});

