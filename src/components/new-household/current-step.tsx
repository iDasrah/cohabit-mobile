import {View, Text, StyleSheet} from 'react-native'
import React from 'react'
import {colors} from "@/constants/colors";

interface CurrentStepProps {
    currentStep: number;
    maxStep: number;
}

export default function CurrentStep({ currentStep, maxStep }: CurrentStepProps) {
    const percent = Math.round((currentStep / maxStep) * 100);

    return (
        <View style={style.container}>
            <View style={style.top}>
                <Text style={style.topText}>Étape {currentStep} sur {maxStep}</Text>
                <Text style={style.topText}>{percent}%</Text>
            </View>
            <View style={style.progressBar}>
                <View style={[style.filledProgress, { width: `${percent}%` }]} />
            </View>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        marginBottom: 30
    },
    top: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    topText: {
        textTransform: "uppercase",
        fontWeight: "bold",
        fontSize: 12
    },
    progressBar: {
        width: '100%',
        height: 10,
        backgroundColor: colors.neutral["50"],
        borderRadius: 5,
        overflow: 'hidden'
    },
    filledProgress: {
        height: '100%',
        backgroundColor: colors.primary["500"],
    }
});
