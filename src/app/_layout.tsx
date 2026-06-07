import {Stack} from "expo-router";
import {SafeAreaView} from "react-native-safe-area-context";
import {colors} from "@/constants/colors";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import ToastManager from "@/components/toast/toast-manager";
import {authClient} from "@/lib/auth-client";
import {ActivityIndicator, StyleSheet} from "react-native";

const queryClient = new QueryClient();

export default function RootLayout() {
    const {data: session, isPending} = authClient.useSession();

    if (isPending) {
        return (
            <SafeAreaView style={style.activityIndicatorContainer}>
                <ActivityIndicator size="large" color={colors.primary["500"]} />
            </SafeAreaView>
        );
    }

    const isLoggedIn = session !== null;

    return (
        <SafeAreaView style={{flex: 1, backgroundColor: colors.neutral["500"]}}>
            <QueryClientProvider client={queryClient}>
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
                <ToastManager />
            </QueryClientProvider>
        </SafeAreaView>
    );
}

const style = StyleSheet.create({
    activityIndicatorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.neutral["500"]
    }
});
