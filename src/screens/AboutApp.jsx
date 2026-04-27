// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import CustomScreenView from '../components/CustomScreenView'
// import HeaderBox from '../components/HeaderBox'
// import CustomText from '../components/CustomText'
// import { colors } from '../constants/color'

// const AboutApp = () => {
//   return (
//     <CustomScreenView>
//      <HeaderBox 
//      title={''}
//      />
//      <CustomText ></CustomText>
//     </CustomScreenView>
//   )
// }

// export default AboutApp

// const styles = StyleSheet.create({})




import { StyleSheet, View, ScrollView, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import CustomScreenView from '../components/CustomScreenView'
import HeaderBox from '../components/HeaderBox'
import CustomText from '../components/CustomText'
import BottomSocialIcon from '../components/BottomSocialIcon'
import { colors } from '../constants/color'
import { width } from '../constants/data'
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons'
import Ionicons from 'react-native-vector-icons/Ionicons'

const AboutApp = () => {
  const aboutData = [
    {
      id: 1,
      title: 'Who We Are',
      content: 'Shopajy is a leading e-commerce platform established in Syria in 2025. We specialize in importing the finest products from China, making them accessible to our customers through social media platforms and our innovative mobile application.',
    },
    {
      id: 2,
      title: 'Our Vision',
      content: 'We strive to be the premier destination for online shopping in the region by providing a seamless, secure, and reliable shopping experience, combined with competitive pricing and the highest standards of quality and service.',
    },
    {
      id: 3,
      title: 'Our Services',
      bullets: [
        'Secure & Diverse Payment Methods: Multiple ways to pay safely.',
        'Competitive Prices: Periodic exclusive offers and the best value for your money.',
        '24/7 Customer Service: Our support team is available around the clock to assist you.',
        'Quality Guarantee: Free replacement for any defective products.',
        'Fast & Safe Delivery: Reliable shipping covering all governorates.',
        'Direct Import: Sourcing directly from the top Chinese factories to ensure excellence.',
      ],
    },
  ];

  return (
    <CustomScreenView>
      <HeaderBox title={'aboutApp'} />


      <Image source={require('../assets/images/Logo.png')} style={{ alignSelf: "center", width: width / 1.7, height: 80, marginVertical: 40 }} />



      {aboutData.map((item) => (
        <View key={item.id} style={styles.card}>
          <CustomText bold xxl style={styles.cardTitle} translate={true}>
            {item.title}
          </CustomText>

          {item.content && (
            <CustomText xs medium style={styles.cardContent} translate={false}>
              {item.content}
            </CustomText>
          )}

          {item.bullets && item.bullets.map((bullet, index) => (
            <CustomText key={index} xs medium style={styles.bulletItem} translate={false}>
              {`• ${bullet}`}
            </CustomText>
          ))}
        </View>
      ))}

      {/* Social Media Section */}
    <BottomSocialIcon />
    </CustomScreenView>
  )
}

export default AboutApp

const styles = StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: colors.gray25.concat(80),
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.gray24,
  },
  cardTitle: {
    color: colors.gray27,
    marginBottom: 15,
  },
  cardContent: {
    color: colors.gray20,
    lineHeight: 22,
  },
  bulletItem: {
    color: colors.gray21,
    lineHeight: 22,
    marginBottom: 10,
    paddingLeft: 5,
  },
  footerSection: {
    alignItems: 'center',
    marginTop: 10,
  },
  followText: {
    marginBottom: 15,
  },
  socialRow: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 15
  },
  socialIcon: {
    marginHorizontal: 10,
  },
  iconPlaceholder: {
    width: 45,
    height: 45,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center"
  },
  versionText: {
    marginBottom: 30,
  },
  divider: {
    width: '80%',
    height: 1,
    backgroundColor: colors.gray13,
    marginBottom: 15,
  },
  copyright: {
    marginBottom: 5,
  },
  madeWithRow: {
    flexDirection: 'row',
    alignItems: 'center',
  }
})