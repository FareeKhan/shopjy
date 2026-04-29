import React, { useState, useEffect } from 'react';
import { View, ScrollView, TouchableOpacity, Modal, StyleSheet, Image, Dimensions, I18nManager } from 'react-native';
import { colors } from '../constants/color';
import CustomText from './CustomText';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { storiesData } from '../constants/data';
import Video from 'react-native-video';

const { width, height } = Dimensions.get('window');



const StatusHeader = () => {
    const [stories, setStories] = useState(storiesData);
    const [activeStory, setActiveStory] = useState(null);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(5000); 

    const handlePress = (story) => {
        setActiveStory(story);
        setDuration(story.type === 'image' ? 8000 : 30000); 
        setStories(prev => prev.map(s => s.id === story.id ? { ...s, isViewed: true } : s));
    };

    const onVideoLoad = (data) => {
        const videoDuration = data.duration * 1000;
        setDuration(videoDuration);
    };

    useEffect(() => {
        let timer;
        if (activeStory) {
            setProgress(0);
            const intervalTime = 100; 
            
            timer = setInterval(() => {
                setProgress((prev) => {
                    const nextProgress = prev + (intervalTime / duration);
                    console.log
                    if (nextProgress >= 1) {
                        setActiveStory(null);
                        return 1;
                    }
                    return nextProgress;
                });
            }, intervalTime);
        }
        return () => clearInterval(timer);
    }, [activeStory, duration]); 

    return (
        <View style={styles.headerContainer}>
          
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {stories.map((item) => (
                    <TouchableOpacity key={item.id} style={styles.avatarContainer} onPress={() => handlePress(item)}>
                        <View style={[
                            styles.circle,
                            { borderColor: item.isViewed ? colors.gray2 : colors.green }
                        ]}>
                            <View style={[styles.innerCircle, { backgroundColor: item.isViewed ? colors.gray29 : colors.green2 }]}>
                                <Ionicons
                                    name={item.isViewed ? I18nManager.isRTL ? "arrow-back" : "arrow-forward" : "bag-handle-outline"}
                                    size={24}
                                    color={item.isViewed ? colors.gray1 : colors.green}
                                />
                            </View>
                        </View>
                        <CustomText xs style={styles.label}>{item.userName}</CustomText>
                    </TouchableOpacity>
                ))}
            </ScrollView>
            <Modal visible={!!activeStory} transparent animationType="fade">
                <View style={styles.modalContainer}>
                    <View style={styles.progressBarContainer}>
                        <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
                    </View>

                    <TouchableOpacity style={styles.closeButton} onPress={() => setActiveStory(null)}>
                        <Ionicons name="close" size={30} color={colors.white} />
                    </TouchableOpacity>

                    {activeStory?.type === 'image' ? (
                        <Image source={{ uri: activeStory.mediaUrl }} style={styles.fullMedia} resizeMode="contain" />
                    ) : (
                        <View style={styles.videoPlaceholder}>
                            {activeStory != null && (
                                <Video
                                    source={{ uri: activeStory.mediaUrl }}
                                    //  source={require('../assets/naat.mp4')}
                                    style={{ width: '100%', height: height / 1.5 }}
                                    resizeMode="contain"
                                    onLoad={onVideoLoad} 
                                    paused={!activeStory}
                                />
                            )}
                        </View>
                    )}
                </View>
            </Modal>
        </View>
    );
};
export default StatusHeader

const styles = StyleSheet.create({
    headerContainer: { paddingVertical: 15, },
    avatarContainer: { alignItems: 'center', marginHorizontal: 10 },
    circle: {
        width: 65,
        height: 65,
        borderRadius: 32.5,
        borderWidth: 2,
        padding: 3,
        justifyContent: 'center',
        alignItems: 'center',
    },
    innerCircle: {
        width: '100%',
        height: '100%',
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    label: { marginTop: 5, color: colors.gray1 },

    modalContainer: { flex: 1, backgroundColor: 'black', justifyContent: 'center' },
    progressBarContainer: {
        position: 'absolute',
        top: 55,
        left: 20,
        right: 20,
        height: 3,
        backgroundColor: 'rgba(255,255,255,0.3)',
        borderRadius: 2,
    },
    progressBar: { height: '100%', backgroundColor: colors.white, borderRadius: 2 },
    closeButton: { position: 'absolute', top: 60, right: 20, zIndex: 10 },
    fullMedia: { width: width, height: height * 0.8 },
    videoPlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});








// const StatusHeader = () => {
//     const [stories, setStories] = useState(storiesData);
//     const [activeStory, setActiveStory] = useState(null);
//     const [progress, setProgress] = useState(0);
    
//     const handlePress = (story) => {
//         setActiveStory(story);

//         setStories(prev => prev.map(s => s.id === story.id ? { ...s, isViewed: true } : s));
//     };

//     useEffect(() => {
//         let timer;
//         if (activeStory) {
//             setProgress(0);
//             timer = setInterval(() => {
//                 setProgress((prev) => {
//                     if (prev >= 1) {
//                         setActiveStory(null); // Close when finished
//                         return 1;
//                     }
//                     return prev + (1 / 300); // 30 seconds = 300 intervals of 100ms
//                 });
//             }, 100);
//         }
//         return () => clearInterval(timer);
//     }, [activeStory]);

//     console.log('ssssss',progress)

//     return (
//         <View style={styles.headerContainer}>
            // <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            //     {stories.map((item) => (
            //         <TouchableOpacity key={item.id} style={styles.avatarContainer} onPress={() => handlePress(item)}>
            //             <View style={[
            //                 styles.circle,
            //                 { borderColor: item.isViewed ? colors.gray2 : colors.green }
            //             ]}>
            //                 <View style={[styles.innerCircle, { backgroundColor: item.isViewed ? colors.gray29 : colors.green2 }]}>
            //                     <Ionicons
            //                         name={item.isViewed ? I18nManager.isRTL ? "arrow-back" : "arrow-forward" : "bag-handle-outline"}
            //                         size={24}
            //                         color={item.isViewed ? colors.gray1 : colors.green}
            //                     />
            //                 </View>
            //             </View>
            //             <CustomText xs style={styles.label}>{item.userName}</CustomText>
            //         </TouchableOpacity>
            //     ))}
            // </ScrollView>

//             <Modal visible={!!activeStory} transparent animationType="fade">
//                 <View style={styles.modalContainer}>
//                     {/* Progress Bar */}
//                     <View style={styles.progressBarContainer}>
//                         <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
//                     </View>

//                     <TouchableOpacity style={styles.closeButton} onPress={() => setActiveStory(null)}>
//                         <Ionicons name="close" size={30} color={colors.white} />
//                     </TouchableOpacity>

//                     {activeStory?.type === 'image' ? (
//                         <Image source={{ uri: activeStory.mediaUrl }} style={styles.fullMedia} resizeMode="contain" />
//                     ) : (
//                         <View style={styles.videoPlaceholder}>
//                             {
//                                 activeStory != null &&
//                                 <Video
//                                     // source={require('../assets/naat.mp4')}
//                                     source={{ uri: activeStory.mediaUrl }}
//                                     style={{ width: '100%', height: height / 1.5 }}
//                                     controls
//                                 />
//                             }
//                         </View>
//                     )}
//                 </View>
//             </Modal>
//         </View>
//     );
// };
// export default StatusHeader