import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    Dimensions
} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import * as ImagePicker from "react-native-image-picker";
import RNFS from "react-native-fs";

import { Images } from '../../assets/Images';
import { navigate } from '../../navigation/NavigationService';

const { width, height } = Dimensions.get('window');

const FaceUploadScreen = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    const handleGalleryPick = async () => {
        const options = {
            storageOptions: {
              skipBackup: true,
              path: "images",
            },
            maxWidth: 500,
            maxHeight: 700,
            quality: 1,
          };

          ImagePicker.launchImageLibrary(options, async (res) => {
            if (res.didCancel || res.error || res.customButton) return;
      
            const base64data = await RNFS.readFile(res.assets[0].uri, "base64");
            setSelectedImage(base64data)
          });
    };

    const handleCameraPick = async () => {
        const options = {
            storageOptions: {
              skipBackup: true,
              path: "images",
            },
            maxWidth: 500,
            maxHeight: 500,
            quality: 0.5,
          };

          ImagePicker.launchCamera(options, async (res) => {
            if (res.didCancel || res.error || res.customButton) return;
      
            const base64data = await RNFS.readFile(res.assets[0].uri, "base64");
            setSelectedImage(base64data)
          });
    };

    const handleUpload = () => {
        navigate('UploadSuccess')
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={selectedImage ? styles.selectedImageSubHeading : styles.subHeading}>FACIAL ATTRIBUTES</Text>
                <Text style={selectedImage ? styles.selectedImageHeading : styles.mainHeading}>Let’s add a Photo</Text>
            </View>

            <View style={styles.seperator} />

            {!selectedImage ? (<>
                <TouchableOpacity style={styles.imageWrapper}>
                    <View style={styles.dottedContainer}>
                        <Image source={Images.upload} style={styles.plusIcon} />
                        <Text style={styles.imageText}>Add an image</Text>
                    </View>
                </TouchableOpacity>

                <View style={styles.actionRow}>
                    <TouchableOpacity style={styles.actionButton} onPress={handleGalleryPick}>
                        <Image source={Images.photo} style={styles.actionIcon} />
                        <Text style={styles.actionText}>From Gallery</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionButton} onPress={handleCameraPick}>
                        <Image source={Images.camera} style={styles.actionIcon} />
                        <Text style={styles.actionText}>Take a selfie</Text>
                    </TouchableOpacity>
                </View>
            </>) :
                <>
                    <View style={styles.previewWrapper}>
                        <Image
                            source={{ uri: `data:image/png;base64,${selectedImage}` }}
                            style={styles.previewImage}
                        />
                    </View>

                    <TouchableOpacity style={styles.uploadButton} onPress={handleUpload}>
                        <Text style={styles.uploadText}>UPLOAD</Text>
                    </TouchableOpacity>
                </>
            }


        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: 65,
    },
    header: {
        alignItems: 'flex-start',
        marginBottom: 10,
        paddingHorizontal: 20,
    },
    subHeading: {
        fontSize: 12,
        color: '#C4C4C4',
        letterSpacing: 1,
        marginBottom: 4,
    },
    selectedImageSubHeading: {
        fontSize: 12,
        color: 'grey',
        letterSpacing: 1,
        marginBottom: 4,
    },
    mainHeading: {
        fontSize: 28,
        fontWeight: '500',
        color: '#B0B0B0',
        marginTop: 10,
    },
    selectedImageHeading : {
        fontSize: 28,
        fontWeight: '500',
        color: 'black',
        marginTop: 10,
    },
    imageWrapper: {
        marginBottom: 80,
        marginTop: 220,
        alignItems: 'center',
        justifyContent: 'center',
    },
    dottedContainer: {
        width: 160,
        height: 190,
        borderRadius: 80,
        borderWidth: 1.5,
        borderColor: '#E5E5E5',
        borderStyle: 'dashed',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FAFAFA',
    },
    plusIcon: {
        width: 40,
        height: 40,
        tintColor: '#D0D0D0',
        marginBottom: 6,
    },
    imageText: {
        fontSize: 14,
        color: '#C4C4C4',
    },
    actionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        marginTop: 40
    },
    actionButton: {
        alignItems: 'center',
    },
    actionIcon: {
        width: 40,
        height: 40,
        marginBottom: 8,
        tintColor: '#000',
    },
    actionText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#000',
    },
    seperator: {
        height: 1,
        backgroundColor: 'grey',
        opacity: 0.3
    },
    previewWrapper: {
        marginVertical: 60,
        borderWidth: 1,
        borderColor: 'green',
        borderRadius: 125,
        width: 250,
        height: 250,
        justifyContent: 'center',
        alignSelf: 'center',
        marginTop: '45%',
        alignItems: 'center',
    },
    previewImage: {
        width: 246,
        height: 246,
        borderRadius: 123,
    },
    uploadButton: {
        backgroundColor: '#111',
        height: 50,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 20,
        marginTop: '40%'
    },
    uploadText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '500',
        letterSpacing: 1,
    },
});

export default FaceUploadScreen;
