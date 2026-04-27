import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { height, mainCategories, width } from '../constants/data'
import RemoteImage from './RemoteImage'
import CustomText from './CustomText'
import { colors } from '../constants/color'

const CategoriesSection = ({ setSelectedCategory, selectedCategory }) => {

    const renderItem = ({ item, index }) => {
        return (
            <TouchableOpacity onPress={() => setSelectedCategory(item?.id)} style={[styles.itemContainer,]}>
                <View style={[styles.imageWrapper,
                selectedCategory == item?.id &&
                {
                    backgroundColor: colors.secondary,
                }

                ]}>
                    <RemoteImage
                        uri={item?.image}
                        style={styles.image}
                    />
                </View>
                <CustomText translate={false} style={{ textAlign: 'center' }}>
                    {item?.englishTitle}
                </CustomText>
            </TouchableOpacity>
        )
    }

    return (
        <View>
            <FlatList
                data={mainCategories}
                keyExtractor={(item, index) => index?.toString()}
                renderItem={renderItem}
                horizontal
                contentContainerStyle={styles.listContent}
                showsHorizontalScrollIndicator={false}
            />
        </View>
    )
}

export default CategoriesSection

const styles = StyleSheet.create({
    itemContainer: {
        alignItems: "center",
        gap: 7,
        marginLeft: 5,
    },
    imageWrapper: {
        width: 80,
        height: 80,
        backgroundColor: colors.black,
        borderRadius: 50,
        alignItems: "center",
        justifyContent: "center",



        borderWidth: 3,
        borderColor: colors.white,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 0.2,
        shadowRadius: 3.84,
        elevation: 5,
    },
    image: {
        width: 40,
        height: 40,
        borderRadius: 50,
    },
    listContent: {
        gap: 20,
        marginTop: 10,
        marginBottom: 20,
    },
})