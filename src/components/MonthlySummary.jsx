import React from 'react';
import { StyleSheet, View } from 'react-native';
import ShadowWrapper from './ShadowWrapper';
import CustomText from './CustomText';
import { colors } from '../constants/color';

const MonthlySummary = () => {
  const progress = 0.64; // 64%

  return (
    <ShadowWrapper style={styles.card}>
      <CustomText bold xxl style={{ marginBottom: 25 }}>This Month Summary</CustomText>
      
      <View style={styles.row}>
        <CustomText semiBold gray>Total Earnings</CustomText>
        <CustomText bold xxxl translate={false}>$320.00</CustomText>
      </View>

      <View style={styles.row}>
        <CustomText semiBold gray>Orders</CustomText>
        <CustomText bold xxl translate={false}>19</CustomText>
      </View>

      <View style={styles.row}>
        <CustomText semiBold gray>Average Commission</CustomText>
        <CustomText bold xxl translate={false}>$16.84</CustomText>
      </View>

      <View style={styles.divider} />

      <View style={styles.progressHeader}>
        <CustomText semiBold gray>Progress Toward Goal</CustomText>
        <CustomText bold xxl style={{ color: colors.blue }} translate={false}>64%</CustomText>
      </View>

      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: `${progress * 100}%` }]} />
      </View>



      <CustomText semiBold gray s style={{ textAlign: 'center', marginTop: 12 }}>
        Goal: $500 / Month
      </CustomText>
    </ShadowWrapper>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: colors.white, padding: 20, borderRadius: 10,top:-20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  divider: { height: 1, backgroundColor: colors.blue4, marginVertical: 10 },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  progressBarBg: { height: 10, backgroundColor: colors.blue4, borderRadius: 5, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: colors.blue, borderRadius: 5 }
});

export default MonthlySummary;