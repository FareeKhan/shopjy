import { StyleSheet, View } from 'react-native'
import CustomText from '../components/CustomText'
import PriceSymbol from '../components/PriceSymbol'
import DollarText from '../components/DollarText'
import { colors } from '../constants/color'
import { fonts } from '../constants/fonts'

const PriceWithUsdValue = ({ usdPrice, textEnd, price, priceStyle, smallSymbol, usdRight,themeColor }) => {
    return (
        <View style={textEnd && { alignItems: 'flex-end' }}>


            {
                price == 'free' ?
                    <CustomText style={themeColor} medium>free</CustomText>
                    :

                    <>
                        <CustomText bold xxxl style={[{ color: colors.gray23 }, priceStyle]} translate={false}>{price} <PriceSymbol style={[{ fontSize: 16, fontFamily: fonts.bold }, priceStyle, smallSymbol && { fontSize: 16 }]} /></CustomText>
                        {
                            usdPrice &&
                            <DollarText usdPrice={usdPrice} style={{ textAlign: 'left' }} usdRight={usdRight} />
                        }
                    </>
            }

        </View>
    )
}

export default PriceWithUsdValue

const styles = StyleSheet.create({})