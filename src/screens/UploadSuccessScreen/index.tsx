import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Images } from '../../assets/Images';

const { width, height } = Dimensions.get('window');

const UploadSuccessScreen = ({ navigation }) => {
  const [progress, setProgress] = useState(0.01); // starting at 30%

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 1) {
          clearInterval(interval);
          return 1;
        }
        return prev + 0.01;
      });
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.closeIcon} onPress={() => navigation.goBack()}>
        <Text style={styles.closeText}>✕</Text>
      </TouchableOpacity>


      <View style={styles.tickContainer}>
          <Image
            source={Images.success} 
            style={styles.tickIcon}
          />
      </View>


      <View style={styles.messageContainer}>
        <Text style={styles.subText}>Selfie captured perfectly!</Text>
        <Text style={styles.subText}>Let’s build your own fashion avatar.</Text>
      </View>


      <View style={styles.progressBarWrapper}>
        <View style={[styles.progressBarFill, { width: `${progress * 100}%` }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  closeIcon: {
    position: 'absolute',
    top: 60,
    right: 24,
    zIndex: 10,
  },
  closeText: {
    fontSize: 24,
    color: '#000',
  },
  tickContainer: {
    marginTop: height * 0.22,
    marginBottom: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  tickIcon: {
    width: 155,
    height: 155,
    tintColor: '#0C7C3E',
    resizeMode: 'contain',
  },
  messageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 55,
  },

  subText: {
    fontSize: 16,
    lineHeight: 26,
    color: '#000',
    opacity: 0.7,
    fontWeight: '400',
    textAlign: 'center',
  },
  progressBarWrapper: {
    width: width - 60,
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 5,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#000',
    borderRadius: 5,
  },
});

export default UploadSuccessScreen;
