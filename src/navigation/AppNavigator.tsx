import * as React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Onboarding, FaceUpload, UploadSuccessScreen } from '../screens';

const AppNavigator = () => {
    const Stack = createNativeStackNavigator();
    return (
        <Stack.Navigator screenOptions={{
            headerShown: false
        }}>
            <Stack.Screen name="Onboarding" component={Onboarding} />
            <Stack.Screen name="FaceUpload" component={FaceUpload} />
            <Stack.Screen name="UploadSuccess" component={UploadSuccessScreen} />
        </Stack.Navigator>
    )
}

export default AppNavigator;