import React from 'react'
import CurrentStep from "@/components/auth/current-step";
import {StyleSheet, Text, TextInput, TouchableOpacity, View} from "react-native";
import {colors} from "@/constants/colors";
import {Control, Controller} from "react-hook-form";
import {ArrowRight, Eye, EyeOff, Lock, Mail, User} from "lucide-react-native";
import Register from "@/components/auth/register";
import StepHeader from "@/components/auth/step-header";
import NextButton from "@/components/auth/next-button";

interface NewHouseholdThirdStepProps {
    control: Control<{
        householdTitle: string
        name: string
        email: string
        password: string
    }, any, {
        householdTitle: string
        name: string
        email: string
        password: string
    }>;
    onSubmit: () => void;
}

export default function NewHouseholdThirdStep({control, onSubmit}: NewHouseholdThirdStepProps) {
    return (
        <>
            <CurrentStep currentStep={3} maxStep={4}/>
            <StepHeader title={"Créez votre compte"} subtitle={"Vous y êtes presque."}/>
            <Register control={control}/>
            <View style={style.bottomContainer}>
                <NextButton onPress={onSubmit}/>
            </View>
        </>
    )
}

const style = StyleSheet.create({
    bottomContainer: {
        marginTop: 30,
        alignItems: 'center'
    },
});