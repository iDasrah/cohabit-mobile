import React from 'react'
import CurrentStep from "@/components/auth/current-step";
import StepHeader from "@/components/auth/step-header";
import {StyleSheet, View} from "react-native";
import CodeContainer from "@/components/auth/code-container";
import NextButton from "@/components/auth/next-button";
import {useWatch} from "react-hook-form";

interface JoinHouseholdFirstStepProps {
    control: any;
    onNext: () => void;
}

export default function JoinHouseholdFirstStep({control, onNext}: JoinHouseholdFirstStepProps) {
    const code: string = useWatch({name: "code", control});

    return (
        <>
            <View>
                <CurrentStep currentStep={1} maxStep={2}/>
                <StepHeader title={"Entrez votre code"}
                            subtitle="Saisissez le code à 6 caractères partagé par vos colocataires pour rejoindre votre nouvel espace de vie."/>
                <CodeContainer control={control}/>
            </View>
            <NextButton onPress={onNext} canPress={code.length === 6}/>
        </>
    )
}

const style = StyleSheet.create({});
