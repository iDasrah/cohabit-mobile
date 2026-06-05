import {Stack} from "expo-router";
import {SafeAreaView} from "react-native-safe-area-context";
import {colors} from "@/constants/colors";

export default function RootLayout() {
    const isLoggedIn = false;

    return (
        <SafeAreaView style={{flex: 1, backgroundColor: colors.neutral["500"]}}>
            <Stack screenOptions={{headerShown: false}}>
                <Stack.Protected guard={!isLoggedIn}>
                    <Stack.Screen name="(auth)"/>
                </Stack.Protected>
                <Stack.Protected guard={isLoggedIn}>
                    <Stack.Screen
                        name="(app)/(tabs)"
                        options={{
                            headerShown: false,
                        }}
                    />
                </Stack.Protected>
            </Stack>
        </SafeAreaView>
    );
}
