import { StyleSheet, Text, View, } from 'react-native'
import CustomScreenView from '../components/CustomScreenView'
import HeaderBox from '../components/HeaderBox'
import { privacyPolicyData, termsData } from '../constants/data'
import CustomText from '../components/CustomText'

const TermsAndCondition = ({ route }) => {
    const { screen } = route?.params || ''

    const data = screen == 'terms' ? termsData : privacyPolicyData

    return (
        <CustomScreenView>
            <HeaderBox
                title={screen == 'terms' ? 'termsCondition' : 'privacyPolicy'}
                style={{ marginBottom: 25 }}
            />

            {data.map((item) => (
                <View key={item.id} style={styles.section}>
                    <CustomText style={styles.sectionTitle} bold>{item.title}</CustomText>
                    <CustomText style={styles.sectionContent}>{item.content}</CustomText>
                    {item.bullets && item.bullets.map((bullet, index) => (
                        <CustomText key={index} style={styles.bulletItem}>
                            {`• ${bullet}`}
                        </CustomText>
                    ))}
                </View>
            ))}
        </CustomScreenView>
    )
}

export default TermsAndCondition

const styles = StyleSheet.create({
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 16,
        marginBottom: 8,
    },
    sectionContent: {
        fontSize: 14,
        color: '#4A5568',
        lineHeight: 20,
        textAlign: 'justify',
    },
    bulletItem: {
        fontSize: 14,
        color: '#4A5568',
        lineHeight: 22,
        marginLeft: 10, // Indents the bullet from the left
        marginTop: 4,   // Adds a little space between bullets
    },
})