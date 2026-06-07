import {StyleSheet, Text, View} from 'react-native'
import React from 'react'
import {colors} from "@/constants/colors";

interface StepHeaderProps {
    title: string;
    subtitle: string;
}

export default function StepHeader({title, subtitle}: StepHeaderProps) {
    return (
        <View style={style.container}>
            <Text style={style.title}>{title}</Text>
            <Text style={style.subtitle}>{subtitle}</Text>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        gap: 10,
        marginBottom: 20
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    subtitle: {
        fontSize: 18,
        color: colors.neutral["900"]
    },
});