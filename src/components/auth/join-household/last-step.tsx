import {View} from 'react-native'
import React from 'react'
import CurrentStep from "@/components/auth/current-step";
import StepHeader from "@/components/auth/step-header";
import Register from "@/components/auth/register";
import NextButton from "@/components/auth/next-button";

interface JoinHouseholdLastStepProps {
    control: any;
    onSubmit: () => void;
    canNext: boolean;
}

export default function JoinHouseholdLastStep({control, onSubmit, canNext}: JoinHouseholdLastStepProps) {
    return (
        <>
            <View>
                <CurrentStep currentStep={2} maxStep={2}/>
                <StepHeader title={"Créez votre compte"} subtitle={"Vous y êtes presque."}/>
                <Register control={control}/>
            </View>
            <NextButton onPress={onSubmit} text="Terminer" canPress={canNext}/>
        </>
    )
}
