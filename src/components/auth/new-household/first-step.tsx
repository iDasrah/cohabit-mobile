import {StyleSheet, Text, TextInput, View} from 'react-native'
import React from 'react'
import CurrentStep from "../current-step";
import {colors} from "@/constants/colors";
import {Control, Controller} from "react-hook-form";
import {Image} from "expo-image";
import StepHeader from "@/components/auth/step-header";
import NextButton from "@/components/auth/next-button";

interface NewHouseholdFirstStepProps {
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
    canNext: boolean;
    onNext: () => void;
}

export default function NewHouseholdFirstStep({control, onNext, canNext}: NewHouseholdFirstStepProps) {

    return (
        <>
            <View>
                <CurrentStep currentStep={1} maxStep={4}/>
                <StepHeader title={"Nommez votre foyer"}
                            subtitle={"Donnez un nom unique à votre espace de vie partagé pour commencer à vous organiser."}/>
                <View style={style.formContainer}>
                    <View>
                        <Text style={style.formTitle}>Nom du foyer</Text>
                        <Controller control={control} rules={{required: true}} render={({field}) => (
                            <TextInput textContentType="name" style={style.input}
                                       placeholder="Ex: La Casa de Papel, Appart 402..."
                                       onChangeText={field.onChange} value={field.value}/>
                        )} name="householdTitle"/>
                    </View>
                    <Image source="https://picsum.photos/1280/720" style={style.image}/>
                </View>
            </View>

            <View style={style.bottomContainer}>
                <NextButton onPress={onNext} canPress={canNext}/>
                <Text style={style.bottomText}>
                    Vous pourrez modifier ce nom à tout moment dans les paramètres de votre foyer.
                </Text>
            </View>
        </>
    )
}

const style = StyleSheet.create({
    formContainer: {
        backgroundColor: colors.neutral["50"],
        padding: 25,
        borderRadius: 16,
    },
    formTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 10,
        textTransform: "uppercase"
    },
    input: {
        backgroundColor: colors.neutral["400"],
        padding: 18,
        borderRadius: 8,
        fontSize: 16,
        borderWidth: 1,
        borderColor: colors.neutral["600"],
    },
    image: {
        width: "100%",
        height: 200,
        borderRadius: 10,
        marginTop: 20
    },
    bottomContainer: {
        marginTop: 20,
        gap: 10,
        alignItems: 'center'
    },
    bottomText: {
        fontSize: 12,
        color: colors.neutral["900"],
        textAlign: 'center'
    }
});