
import React, { useState } from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import CustomScreenView from '../components/CustomScreenView';
import ShadowWrapper from '../components/ShadowWrapper';
import CustomText from '../components/CustomText';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { colors } from '../constants/color';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';

const AddNewCardScreen = ({ navigation }) => {
    const [saveCard, setSaveCard] = useState(false);

    const [cardNumber, setCardNumber] = useState('');
    const [cardHolder, setCardHolder] = useState('');
    const [expiryDate, setExpiryDate] = useState('');
    const [ccv, setCcv] = useState('');

    const handleExpiryChange = (text) => {
        let cleanText = text.replace(/\D/g, '');

        if (cleanText.length > 0) {
            if (cleanText[0] !== '0' && cleanText[0] !== '1') {
                cleanText = '0' + cleanText;
            }
            if (cleanText.length === 2 && cleanText[0] === '1') {
                if (!['0', '1', '2'].includes(cleanText[1])) {
                    cleanText = cleanText[0];
                }
            }
        }

        if (cleanText.length >= 3) {
            setExpiryDate(`${cleanText.slice(0, 2)}/${cleanText.slice(2, 4)}`);
        } else {
            setExpiryDate(cleanText);
        }
    };

    return (
        <CustomScreenView>

            <LinearGradient
                colors={['#0F172A', '#1E293B']}
                style={styles.cardPreview}
            >
                <View style={{ paddingTop: 25, paddingHorizontal: 20 }}>
                    <View style={styles.cardTop}>
                        <View style={styles.chipContainer}>
                            <MaterialCommunityIcons name="integrated-circuit-chip" size={35} color={colors.gray2} />
                        </View>
                        <CustomText style={styles.cardType}>VISA</CustomText>
                    </View>

                    <CustomText bold xxl style={styles.previewNumber} translate={false}>
                        {cardNumber ? cardNumber.replace(/\d{4}(?=.)/g, '$& ') : '••••  ••••  ••••  ••••'}
                    </CustomText>

                    <View style={styles.cardBottom}>
                        <View>
                            <CustomText gray xs style={styles.cardLabel}>Card Holder</CustomText>
                            <CustomText bold style={styles.whiteText}>{cardHolder || 'YOUR NAME'}</CustomText>
                        </View>
                        <View style={{ alignItems: 'flex-end' }}>
                            <CustomText gray xs style={styles.cardLabel}>Expires</CustomText>
                            <CustomText bold style={styles.whiteText}>{expiryDate || 'MM/YY'}</CustomText>
                        </View>
                    </View>
                </View>
            </LinearGradient>



            <ShadowWrapper style={styles.formCard}>
                <CustomInput
                    label="Card Number"
                    placeholder="1234 5678 9101 12"
                    keyboardType="numeric"
                    borderInput
                    maxLength={16}
                    value={cardNumber}
                    onChangeText={setCardNumber}
                    rightIcon={<FontAwesome name="hashtag" size={18} color={colors.gray23} />}
                />

                <CustomInput
                    label="Cardholder Name"
                    placeholder="John Peter"
                    borderInput
                    rightIcon={<Feather name="user" size={18} color={colors.gray23} />}
                    value={cardHolder}
                    onChangeText={setCardHolder}
                />

                <View style={styles.row}>
                    <View style={{ flex: 1 }}>
                        {/* <CustomInput
                            label="Expiry Date"
                            placeholder="MM/YY"
                            borderInput
                            rightIcon={<MaterialIcons name="date-range" size={18} color={colors.gray23} style={{ right: 10 }} />}
                        /> */}
                        <CustomInput
                            label="Expiry Date"
                            placeholder="MM/YY"
                            keyboardType="numeric"
                            maxLength={5} // MM/YY
                            value={expiryDate}
                            onChangeText={handleExpiryChange}
                            borderInput
                            rightIcon={<MaterialIcons name="date-range" size={18} color={colors.gray23} style={{ right: 10 }} />}
                        />
                    </View>
                    <View style={{ width: 15 }} />
                    <View style={{ flex: 1 }}>
                        <CustomInput
                            label="CCV"
                            placeholder="123"
                            keyboardType="numeric"
                            secureTextEntry
                            borderInput
                            maxLength={4}
                            value={ccv}
                            onChangeText={setCcv}
                            rightIcon={<Feather name="lock" size={18} color={colors.gray23} style={{ right: 10 }} />}
                        />
                    </View>
                </View>

                {/* Save Card Checkbox */}
                <TouchableOpacity
                    style={styles.checkboxRow}
                    activeOpacity={0.8}
                    onPress={() => setSaveCard(!saveCard)}
                >

                    <View style={styles.checkboxTextContainer}>
                        <CustomText bold xs style={styles.checkboxTitle}>Save card for future use</CustomText>
                        <CustomText xs style={styles.checkboxSubTitle}>حفظ البطاقة للاستخدام المستقبلي</CustomText>
                    </View>

                    <View style={[styles.checkbox, saveCard && styles.checkboxActive]}>
                        {saveCard && <Feather name="check" size={14} color={colors.white} />}
                    </View>
                </TouchableOpacity>

                <CustomButton
                    title="Add Card"
                    increaseHeight
                    style={styles.addBtn}
                />

                <CustomButton
                    title={'Back'}
                    style={[styles.primaryButton, { backgroundColor: colors.gray25, marginTop: 20 }]}
                    textStyle={{ fontSize: 16 }}
                    transparent
                    onPress={() => navigation.goBack()}

                />

            </ShadowWrapper>

        </CustomScreenView>
    );
};

export default AddNewCardScreen;

const styles = StyleSheet.create({
    container: {
        padding: 16,
        paddingTop: 30,
    },
    formCard: {
        backgroundColor: colors.white,
        padding: 20,
        borderRadius: 20,
        paddingBottom: 30,
        marginTop:0
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 30,
        marginBottom: 30,
        padding: 15,
        borderWidth: 1,
        borderColor: colors.gray13,
        borderRadius: 15,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: colors.purple3,
        backgroundColor: colors.purple4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxActive: {
        backgroundColor: colors.secondary,
        borderColor: colors.secondary,
    },
    checkboxTextContainer: {
        flex: 1,
        paddingHorizontal: 10,
    },
    checkboxTitle: {
        color: colors.gray23,
    },
    checkboxSubTitle: {
        color: colors.gray21,
        marginTop: 2,
    },
    addBtn: {
        backgroundColor: colors.gray23,
        borderRadius: 15,
    },
    primaryButton: {
        height: 50
    },



    cardPreview: {
        height: 200,
        borderRadius: 10,
        marginBottom: 30,
        marginTop: 20
    },
    cardTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    chipContainer: {
        width: 45,
        height: 35,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center'
    },
    cardType: {
        color: 'rgba(255,255,255,0.5)',
        fontWeight: 'bold',
        fontSize: 16
    },
    previewNumber: {
        color: colors.white,
        letterSpacing: 2,
        marginVertical: 20,
        textAlign: 'center'
    },
    cardBottom: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    cardLabel: {
        color: 'rgba(255,255,255,0.5)',
        marginBottom: 4
    },
    whiteText: {
        color: colors.white
    },
});

