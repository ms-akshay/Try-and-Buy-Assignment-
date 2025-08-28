import React from 'react';
import { View, Text, Image, Dimensions, TouchableOpacity, StyleSheet } from 'react-native';
import { Images } from '../../assets/Images';
import { navigate } from '../../navigation/NavigationService';

const { width, height } = Dimensions.get('window');

const Onboarding = () => {
  return (
    <View style={styles.container}>
      <Image
        source={Images.lady}
        style={styles.image}
        resizeMode="cover"
      />
      <Text style={styles.text}>
        Hi, I am your fashion advisor. Let's get you started with creating your mix & match fashion avatar.
      </Text>
      <TouchableOpacity style={styles.button} onPress={() => navigate('FaceUpload')} activeOpacity={0.7}>
        <Image source={Images.rightArrow} style={styles.arrow} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  image: {
    width: width * 0.849,
    height: height * 0.577,
    marginTop: '30%',
    marginBottom: 10,
  },
  text: {
    fontSize: 22,
    opacity: 0.7,
    lineHeight: 34,
    textAlign: 'left',
  },
  button: {
    alignSelf: 'flex-end',
    marginTop: 10,
    paddingHorizontal: 25,
  },
  arrow: {
    width: 52,
    height: 52,
  },
});

export default Onboarding;
