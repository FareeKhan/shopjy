import { FlatList, I18nManager, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { subCategories } from '../constants/data'
import CustomText from './CustomText'
import { colors } from '../constants/color'
import TitleViewAll from './TitleViewAll'

const SubCategories = ({ selectedSubcategory, setSelectedSubCategory,title }) => {
    const renderItem = ({ item, index }) => {
        const selectedItem  = selectedSubcategory == item?.englishTitle
        return (
            <TouchableOpacity onPress={() => setSelectedSubCategory(item?.englishTitle)} style={[{ backgroundColor: colors.gray18, paddingHorizontal: 15, paddingVertical: 8, borderRadius: 50 }, selectedItem&& { backgroundColor: colors.secondary }]}>
                <CustomText style={[{color:colors.black3},selectedItem && {color:colors.black}]}>{I18nManager.isRTL ? item?.title:item?.englishTitle}</CustomText>
            </TouchableOpacity>
        )
    }
    return (
        <View>
            <TitleViewAll
                title={title}
            />
            <FlatList
                data={subCategories}
                keyExtractor={(item, index) => index?.toString()}
                renderItem={renderItem}
                horizontal
                contentContainerStyle={{ gap: 10, marginTop: 10, marginBottom: 20 }}
                showsHorizontalScrollIndicator={false}

            />
        </View>
    )
}

export default SubCategories

const styles = StyleSheet.create({})