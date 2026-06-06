import {View, Text, TouchableOpacity, StyleSheet} from 'react-native'
import React from 'react'
import {colors} from "@/constants/colors";
import {ArrowRight} from "lucide-react-native";

interface NextButtonProps {
    onPress: () => void;
    canPress?: boolean;
    text?: string;
}

export default function NextButton({onPress, canPress = true, text = "Suivant"}: NextButtonProps) {
    return (
        <TouchableOpacity style={[style.container, canPress ? {backgroundColor: colors.primary["500"]} : {backgroundColor: colors.neutral["600"]}]}
                          activeOpacity={.8} onPress={onPress}>
            <Text style={style.text}>{text}</Text>
            <ArrowRight size={24} color="white"/>
        </TouchableOpacity>
    )
}

const style = StyleSheet.create({
    container: {
        width: "100%",
        padding: 20,
        borderRadius: 32,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10
    },
    text: {
        color: "white",
        fontWeight: 'bold',
        fontSize: 20,
    },
});
