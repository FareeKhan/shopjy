import DirhamSymbol from '../components/DirhamSymbol'
export const GOOGLE_API = 'AIzaSyBJVhlenAMsRkF2yHARSey2mtIFEW2_rfo'

export const currencySymbol = (currency, size, top, red) => {
    switch (currency) {
        case 'AED': return { type: 'component', value: <DirhamSymbol size={size} top={top} red={red} /> }
        case 'USD': return { type: 'text', value: '$' };
        case 'SYP': return { type: 'text', value: 'SYP' };
        default: return { type: 'text', value: 'SYP' }
    }
}

const conversionRates = {
    AED: 1,
    USD: 0.27,
    SYP: 3500,
};

export const useConvertPrice = () => {
    const currency = useSelector((state) => state?.currency?.currency)
    return (price) => {
        const rate = conversionRates[currency]
        return Number((price * rate)?.toFixed(2))
    }
}

export const subTotalCalculation = (data) => {
    const subTotal = data?.reduce((total, item) => {
        const price = item?.discountPrice ? item?.discountPrice : item?.price
        return total + price * item?.quantity
    }, 0)
    return subTotal
}


export const dollarSum = (data) => {
    const total = data?.reduce((total, item) => total + item?.usdEquivalent * item?.quantity, 0)
    return total?.toFixed(2)
}