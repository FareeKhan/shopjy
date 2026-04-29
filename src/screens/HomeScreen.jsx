import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import CustomScreenView from '../components/CustomScreenView'
import HeaderBox from '../components/HeaderBox'
import CustomText from '../components/CustomText'
import CustomCarousel from '../components/CustomCarousel'
import TitleViewAll from '../components/TitleViewAll'
import CategoriesSection from '../components/CategoriesSection'
import SubCategories from '../components/SubCategories'
import ProductCardData from '../components/ProductCardData'
import AdverismentCard from '../components/AdverismentCard'
import StatusHeader from '../components/StatusHeader'
import i18next from 'i18next'
import { colors } from '../constants/color'
import { kitchenProducts, width } from '../constants/data'
import TitleWithChangeColor from '../components/TitleWithChangeColor'

const HomeScreen = ({ route }) => {
    const isHomeScreen = route?.name === 'HomeScreen'
    const isCategoryScreen = route?.name === 'CategoryScreen'

    const [selectedCategory, setSelectedCategory] = useState('1')
    const [selectedSubcategory, setSelectedSubCategory] = useState('coffeSets')
    return (
        <CustomScreenView>
            <HeaderBox
                logo
                isBack={false}
                threeLines
                cart
            />

            {
                isHomeScreen &&
                <StatusHeader />

            }

            {
                isHomeScreen &&
                <>
                    <TitleWithChangeColor
                        title={'trustStart'}
                        colorText={'experience'}
                        subTitle={'shopThousand'}
                        semiBold
                        style={{ width: "80%" }}
                        subTitleStyle={{ width: "80%", alignSelf: 'center' }}
                    />
                </>
            }

            {
                isCategoryScreen &&
                <TitleViewAll
                    title={'specialForYou'}
                />
            }

            <CustomCarousel />

            <TitleViewAll
                title={'categories'}
                viewAll
            />

            <CategoriesSection
                setSelectedCategory={setSelectedCategory}
                selectedCategory={selectedCategory}
            />

            {
                isHomeScreen &&
                <AdverismentCard
                    headTitle={'specialOffer'}
                    discount={'discount'}
                    subTitle={'wallBoards'}
                />
            }

            {
                isCategoryScreen &&
                <SubCategories
                    title={'coffeSet'}
                    setSelectedSubCategory={setSelectedSubCategory}
                    selectedSubcategory={selectedSubcategory}
                />
            }

            <TitleViewAll
                title={isCategoryScreen ? selectedSubcategory : 'teaCoffe'}
            />
            <ProductCardData
                data={kitchenProducts}
            />

        </CustomScreenView>
    )
}

export default HomeScreen

const styles = StyleSheet.create({})