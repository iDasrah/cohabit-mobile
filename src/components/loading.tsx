import {ActivityIndicator, StyleSheet} from 'react-native'
import React from 'react'
import {colors} from "@/constants/colors";
import {SafeAreaView} from "react-native-safe-area-context";

export default function Loading() {
    return (
        <SafeAreaView style={style.activityIndicatorContainer}>
            <ActivityIndicator size="large" color={colors.primary["500"]} />
        </SafeAreaView>
    )
}

const style = StyleSheet.create({
    activityIndicatorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.neutral["500"]
    }
});
