import {StyleSheet, TextInput, View} from 'react-native'
import React from 'react'
import {colors} from "@/constants/colors";

interface DigitContainerProps {
    value: string;
    forwardRef: (el: TextInput | null) => void;
    onChangeText: (text: string) => void;
    onKeyPress: (event: any) => void;
}

export default function DigitContainer({value, forwardRef, onChangeText, onKeyPress}: DigitContainerProps) {
    return (
        <View style={style.container}>
            <TextInput
                keyboardType="default"
                ref={forwardRef}
                value={value}
                onChangeText={onChangeText}
                onKeyPress={onKeyPress}
                maxLength={1}
                style={style.input}
                autoCapitalize="characters"
                autoCorrect={false}
                spellCheck={false}
            />
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        width: 36,
        height: 48,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.neutral["600"],
        backgroundColor: colors.neutral["50"],
        justifyContent: "center",
        alignItems: "center"
    },
    input: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.neutral["900"],
        textAlign: "center",
        width: "100%"
    }
});