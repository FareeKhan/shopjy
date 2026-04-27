import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import TitleViewAll from './TitleViewAll'
import CustomText from './CustomText'
import { colorArray } from '../constants/data'
import { colors } from '../constants/color'

const OptionTabs = ({ data, title,style,setSelectedItem,selectedItem }) => {

    const renderItem = ({ item, index }) => {
            const selectedTab = selectedItem == item?.label

        if (title == 'size') {
     const selectedTab = selectedItem ==  item
            return (
                <TouchableOpacity 
                    onPress={()=>setSelectedItem(item)} 
                    style={[styles.sizeBtn,selectedTab && {backgroundColor:colors.black}]}
                >
                    <CustomText style={styles.sizeText} medium l>
                        {item}
                    </CustomText>
                </TouchableOpacity>
            )
        }
        return (
            <TouchableOpacity 
                onPress={()=>setSelectedItem(item?.label)} 
                style={[styles.colorBtn, { borderWidth:2,borderColor:colors.white,backgroundColor: item?.color },selectedTab &&{borderColor:colors.secondary}]}
            >
                <CustomText style={styles.colorText} medium l>
                    {item?.label}
                </CustomText>
            </TouchableOpacity>
        )
    }

    return (
        <View style={[styles.container, style]}>
            <TitleViewAll title={title} xxxl semiBold mv={false} />
            <View>
                <FlatList
                    data={data}
                    keyExtractor={(item, index) => index?.toString()}
                    renderItem={renderItem}
                    horizontal
                    contentContainerStyle={styles.list}
                />
            </View>
        </View>
    )
}

export default OptionTabs

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 20,
    },
    sizeBtn: {
        backgroundColor: colors.gray24,
        paddingVertical: 4,
        paddingHorizontal: 25,
        borderRadius: 5,
    },
    sizeText: {
        color: colors.white,
    },
    colorBtn: {
        paddingVertical: 4,
        paddingHorizontal: 20,
        borderRadius: 5,
    },
    colorText: {
        color: colors.white,
    },
    list: {
        gap: 10,
    }
})