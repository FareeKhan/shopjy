
import { Dimensions, FlatList, StyleSheet, View } from 'react-native'
import React, { useState } from 'react'

import Video from 'react-native-video';
import { width } from '../constants/data';

const { height } = Dimensions.get('screen')

const ReelsScreen = () => {
    return (
        <View style={{ flex: 1, backgroundColor: "red" }}>
            <Video
                source={require('../assets/naat.mp4')}
                style={{ width: "100%", height: 300, backgroundColor: "black" }}
                resizeMode="cover"
                controls
                ignoreSilentSwitch="ignore"
                useTextureView={false}
                paused={true}
            />
        </View>
    )
}

export default ReelsScreen

const styles = StyleSheet.create({})