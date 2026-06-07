import React from 'react'
import CurrentStep from "@/components/auth/current-step";
import {View} from "react-native";
import {Control} from "react-hook-form";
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
    canNext: boolean;
}

export default function NewHouseholdThirdStep({control, onSubmit, canNext}: NewHouseholdThirdStepProps) {
    return (
        <>
            <View>
                <CurrentStep currentStep={3} maxStep={4}/>
                <StepHeader title={"Créez votre compte"} subtitle={"Vous y êtes presque."}/>
                <Register control={control}/>
            </View>
            <NextButton onPress={onSubmit} canPress={canNext}/>
        </>
    )
}