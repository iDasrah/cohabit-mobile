import {StyleSheet, Text, TouchableOpacity, View} from 'react-native'
import React from 'react'
import {ArrowLeft} from "lucide-react-native";
import {colors} from "@/constants/colors";

interface HeadProps {
    onBack: () => void;
    text: string;
}

export default function BackHeader({onBack, text}: HeadProps) {
    return (
        <View style={style.container}>
            <TouchableOpacity onPress={onBack} activeOpacity={.8}>
                <ArrowLeft size={24} color={colors.primary["800"]}/>
            </TouchableOpacity>
            <Text style={style.text}>{text}</Text>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        padding: 20
    },
    text: {
        fontSize: 20,
        color: colors.primary["800"],
        fontWeight: 'bold',
        flex: 1,
        textAlign: "center"
    },
});