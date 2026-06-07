import {StyleSheet, Text, View} from 'react-native'
import React from 'react'
import {ToastVariant} from "@/stores/toast";
import {Check, X} from "lucide-react-native";
import {colors} from "@/constants/colors";

interface ToastProps {
    message: string;
    variant?: ToastVariant;
}

export default function Toast({message, variant = "success"}: ToastProps) {
    const icon = variant === "success" ? <Check size={20} color={colors.success["600"]}/> :
        <X size={20} color={colors.error["600"]}/>;
    const backgroundColor = variant === "success" ? colors.success["50"] : colors.error["50"];
    const borderColor = variant === "success" ? colors.success["200"] : colors.error["100"];
    const textColor = variant === "success" ? colors.success["700"] : colors.error["700"];

    return (
        <View style={[style.container, {backgroundColor, borderColor}]}>
            {icon}
            <Text style={[style.text, {color: textColor}]}>{message}</Text>
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        position: "absolute",
        top: 60,
        left: 20,
        right: 20,
        borderWidth: 1,
        padding: 15,
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        gap: 12
    },
    text: {
        flexShrink: 1
    }
});