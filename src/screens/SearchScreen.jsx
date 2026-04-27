import { FlatList, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import CustomScreenView from '../components/CustomScreenView'
import CustomInput from '../components/CustomInput'
import HeaderBox from '../components/HeaderBox'
import CustomText from '../components/CustomText'
import { kitchenProducts, searchData } from '../constants/data'
import { colors } from '../constants/color'
import ProductCardData from '../components/ProductCardData'
import i18next from 'i18next'

const SearchScreen = () => {

    const [search, setSearch] = useState('')

    const renderItem = ({ item, index }) => {
        return (
            <TouchableOpacity onPress={() => setSearch(item)} style={styles.searchItem}>
                <CustomText>{item}</CustomText>
            </TouchableOpacity>
        )
    }

    return (
        <CustomScreenView>
            <HeaderBox
                logo
                isBack={false}
                threeLines
                cart
            />

            <CustomInput
                searchIcon={true}
                placeholder={'searchProduct'}
                style={styles.searchInput}
                value={i18next.t(search)}
                onChangeText={setSearch}
            />

            <CustomText xxxl medium>recentSearch</CustomText>

            <FlatList
                data={searchData}
                keyExtractor={(item, index) => index?.toString()}
                renderItem={renderItem}
                scrollEnabled={false}
                numColumns={3}
                contentContainerStyle={styles.recentList}
                columnWrapperStyle={styles.columnWrapper}
            />

            <CustomText xxxl medium style={styles.suggestTitle}>
                suggestProduct
            </CustomText>

            <ProductCardData
                data={kitchenProducts}
            />
        </CustomScreenView>
    )
}

export default SearchScreen

const styles = StyleSheet.create({
    searchItem: {
        backgroundColor: colors.gray18,
        marginRight: 10,
        paddingHorizontal: 22,
        paddingVertical: 8,
        borderRadius: 50,
    },
    searchInput: {
        marginTop: 20,
        marginBottom: 35,
    },
    recentList: {
        justifyContent: "space-between",
        gap: 10,
        marginTop: 10,
    },
    columnWrapper: {
        justifyContent: "flex-start",
    },
    suggestTitle: {
        marginTop: 25,
        marginBottom: 15,
    }
})