import {Pressable, StyleSheet, Text, TextInput, View} from 'react-native'
import React, {useEffect, useRef} from 'react'
import {colors} from "@/constants/colors";
import DigitContainer from "@/components/auth/digit-container";
import {useController} from "react-hook-form";

interface CodeContainerProps {
    control: any;
}

export default function CodeContainer({control}: CodeContainerProps) {
    const inputsRef = useRef<Array<TextInput | null>>([]);
    const {field} = useController({
        control,
        name: "code",
        defaultValue: ""
    });

    const handleChangeText = (text: string, index: number) => {
        const char = text.slice(-1).toUpperCase();
        const isValidChar = /^[A-Z0-9]$/.test(char);

        if (char === "" || isValidChar) {
            const code = field.value.split("");
            code[index] = char;
            field.onChange(code.join(""));

            if (char && index < 5) inputsRef.current[index + 1]?.focus();
        }
    }

    const handleKeyPress = (event: any, index: number) => {
        if (event.nativeEvent.key === "Backspace" && index > 0 && !field.value[index]) {
            const code = field.value.split("");
            code[index - 1] = "";
            field.onChange(code.join(""));
            inputsRef.current[index - 1]?.focus();
        }
    }

    const handlePress = () => {
        const targetIndex = Math.min(field.value.length, 5);
        inputsRef.current[targetIndex]?.focus();
    }

    useEffect(() => {
        inputsRef.current[0]?.focus();
    }, [])

    return (
        <Pressable onPress={handlePress}>
            <View style={style.container} pointerEvents="none">
                {[...Array(3)].map((_, index) => (
                    <DigitContainer key={index} onChangeText={(text) => handleChangeText(text, index)}
                                    onKeyPress={(event) => handleKeyPress(event, index)}
                                    forwardRef={(el) => inputsRef.current[index] = el}
                                    value={field.value[index] || ""}/>
                ))}
                <Text style={style.separator}>-</Text>
                {[...Array(3)].map((_, index) => (
                    <DigitContainer key={index} onChangeText={(text) => handleChangeText(text, index + 3)}
                                    onKeyPress={(event) => handleKeyPress(event, index + 3)}
                                    forwardRef={(el) => inputsRef.current[index + 3] = el}
                                    value={field.value[index + 3] || ""}/>
                ))}
            </View>
        </Pressable>

    )
}

const style = StyleSheet.create({
    container: {
        marginTop: 40,
        flexDirection: "row",
        gap: 6,
        alignItems: "center",
        justifyContent: "center"
    },
    separator: {
        fontSize: 48,
        fontWeight: 'bold',
        color: colors.neutral["900"],
    }
});