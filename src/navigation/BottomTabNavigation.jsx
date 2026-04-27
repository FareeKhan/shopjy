import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';

import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import AccountScreen from '../screens/AccountScreen';
import CustomText from '../components/CustomText';
import ReelsScreen from '../screens/ReelsScreen';

const Tab = createBottomTabNavigator();

const CustomTabBar = ({ state, descriptors, navigation }) => {
    return (
        <View style={styles.tabContainer}>
            {state.routes.map((route, index) => {
                const isFocused = state.index === index;

                const onPress = () => {
                    const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name);
                    }
                };

                const getIcon = (name, focused) => {
                    let iconName;
                    if (name === 'HomeScreen') iconName = 'home-outline';
                    else if (name === 'CategoryScreen') iconName = 'grid-outline';
                    else if (name === 'SearchScreen') iconName = 'search-outline';
                    else if (name === 'AccountScreen') iconName = 'person-outline';

                    if(name == 'ReelsScreen'){
                    return <Feather name={'youtube'} size={24} color={focused ? '#fff' : '#2D3748'} />;

                    }
                    return <Ionicons name={iconName} size={24} color={focused ? '#fff' : '#2D3748'} />;
                };

                const getName = (name, focused) => {
                    let tabName;
                    if (name === 'HomeScreen') tabName = 'home';
                    else if (name === 'CategoryScreen') tabName = 'category';
                    else if (name === 'SearchScreen') tabName = 'search';
                    else if (name === 'AccountScreen') tabName = 'account';
                    else if (name === 'ReelsScreen') tabName = 'Reels';
                    return tabName;
                };

                if (isFocused) {
                    return (
                        <TouchableOpacity key={index} onPress={onPress} style={styles.activeTabWrapper}>

                            <View style={styles.activeIconCircle}>
                                {getIcon(route.name, true)}
                            </View>
                            <CustomText style={styles.activeLabel}>{getName(route.name)}</CustomText>
                        </TouchableOpacity>
                    );
                }

                return (
                    <TouchableOpacity key={index} onPress={onPress} style={styles.inactiveTab}>
                        {getIcon(route.name, false)}
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

const BottomTabNavigation = () => {
    return (
        <Tab.Navigator
            initialRouteName="HomeScreen"
            tabBar={(props) => <CustomTabBar {...props} />}
            screenOptions={{ headerShown: false }}
        >
            <Tab.Screen name="HomeScreen" component={HomeScreen} />
            <Tab.Screen name="CategoryScreen" component={HomeScreen} />
            <Tab.Screen name="SearchScreen" component={SearchScreen} />
            <Tab.Screen name="ReelsScreen" component={ReelsScreen} />
            <Tab.Screen name="AccountScreen" component={AccountScreen} />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: 'white',
        borderTopWidth: 0,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        alignItems: 'center',
        justifyContent: 'space-around',
    },
    inactiveTab: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    activeTabWrapper: {
        flex: 1.5,
        alignItems: 'center',
        justifyContent: 'center',
        height: 90,
        bottom: 30,
    },
    svgGapFiller: {
        position: 'absolute',
        top: -10,
    },
    activeIconCircle: {
        width: 55,
        height: 55,
        borderRadius: 30,
        backgroundColor: '#10E3A5',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        marginBottom: 5,
    },
    activeLabel: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#0D1B2A',
        marginTop: 2,
    },
});

export default BottomTabNavigation;